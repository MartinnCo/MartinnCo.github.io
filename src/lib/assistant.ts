/** Loaded only when the visitor opens the assistant. */

interface Answer {
  title: string;
  section: string;
  excerpt: string;
  matches: string[];
  url: string;
}
type Failure = "offline" | "unreachable" | "slow" | "limited";
interface Reply {
  answers: Answer[];
  suggestions: string[];
  fallback: boolean;
}

const TIMEOUT_MS = 20_000;
const RETRY_DELAY_MS = 800;
const CLOSE_LIMIT_MS = 500;
const FOLLOW_UPS = 3;
const COUNT_FROM = 250;
/** Letting go past this share of the panel's height closes it. */
const DRAG_TO_CLOSE = 0.25;
/** So does a swipe faster than this, in px per ms. */
const FLICK_SPEED = 0.5;
/** Only the last part of a drag counts for its speed. */
const FLICK_WINDOW_MS = 100;
const CLOSE_MS = { min: 120, max: 320 };

/** Keeps the link on this site, whatever host the reply names. */
function localPath(url: string) {
  const { pathname, search, hash } = new URL(url, location.origin);
  return location.origin + pathname + search + hash;
}

/** "Experience" for /experience/x, "Projects" for /#projects. */
function kindOf(url: string) {
  const { pathname, hash } = new URL(url, location.origin);
  const name = pathname.split("/")[1] || hash.slice(1) || "FAQ";
  return name[0].toUpperCase() + name.slice(1);
}

/** Text and <mark> nodes; nothing from the server is ever parsed as HTML. */
function highlight(text: string, words: string[]) {
  const wanted = new Set(words);
  return text.split(/([A-Za-z0-9]+[+#]*)/).map((part) => {
    if (!wanted.has(part)) return document.createTextNode(part);
    const mark = document.createElement("mark");
    mark.textContent = part;
    return mark;
  });
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Safari versions differ in the name they give a timeout. */
const isTimeout = (error: unknown) =>
  error instanceof DOMException &&
  ["TimeoutError", "AbortError"].includes(error.name);

/** Sends once more after a dropped connection or a server error, not after a timeout. */
async function post(
  url: string,
  question: string,
  retry = true,
): Promise<Response> {
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ q: question }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (response.status < 500 || !retry) return response;
  } catch (error) {
    if (isTimeout(error) || !retry) throw error;
  }
  await wait(RETRY_DELAY_MS);
  return post(url, question, false);
}

function element(tag: "div" | "p", className: string, text = "") {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text;
  return node;
}

export function startAssistant(dialog: HTMLDialogElement) {
  const find = <T extends Element>(
    selector: string,
    root: ParentNode = dialog,
  ) => root.querySelector<T>(selector)!;
  const template = (name: string) =>
    find<HTMLTemplateElement>(`[data-template="${name}"]`).content.cloneNode(
      true,
    ) as DocumentFragment;

  const form = find<HTMLFormElement>("form");
  const input = find<HTMLInputElement>("input");
  const count = find<HTMLElement>("[data-length]");
  const log = find<HTMLElement>("[data-log]");
  const announce = find<HTMLElement>("[data-announce]");
  // On touch screens, focusing the input would open the keyboard over the answers.
  const finePointer = matchMedia("(pointer: fine)");
  const asked = new Set<string>();
  let busy = false;

  function card(answer: Answer, open: boolean) {
    const node = template("card");
    const kind = kindOf(answer.url);
    const isFaq = kind === "FAQ";
    const title = isFaq ? answer.section : answer.title;
    const label = new Set(isFaq ? [kind] : [kind, answer.section]);
    find<HTMLDetailsElement>("details", node).open = open;
    find("[data-kind]", node).textContent = [...label].join(" · ");
    find("[data-title]", node).textContent = title;
    find("[data-peek]", node).textContent = answer.excerpt;
    find("[data-excerpt]", node).append(
      ...highlight(answer.excerpt, answer.matches),
    );
    const link = find<HTMLAnchorElement>("[data-link]", node);
    link.href = localPath(answer.url);
    link.setAttribute("aria-label", `Read more: ${title}`);
    return node;
  }

  function followUps(suggestions: string[]) {
    const chips = element("div", "chips");
    const fresh = suggestions.filter((question) => !asked.has(question));
    for (const question of fresh.slice(0, FOLLOW_UPS)) {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.dataset.ask = question;
      chip.textContent = question;
      chips.append(chip);
    }
    return chips;
  }

  function show(answer: HTMLElement, reply: Reply) {
    // Greetings and "no match" are plain sentences, not places on the site.
    const cards = reply.answers.filter(({ section }) => section);
    if (cards.length) {
      answer.replaceChildren(...cards.map((item, i) => card(item, i === 0)));
      announce.textContent = `${cards.length} ${cards.length === 1 ? "result" : "results"}. ${cards[0].excerpt}`;
    } else {
      const text = reply.answers[0].excerpt;
      answer.replaceChildren(element("p", "message", text));
      announce.textContent = text;
    }
    answer.append(followUps(reply.suggestions));
    if (reply.fallback) answer.append(template("email"));
  }

  function fail(answer: HTMLElement, name: Failure) {
    answer.replaceChildren(template(name));
    announce.textContent = answer.textContent;
  }

  async function ask(question: string) {
    if (busy || !question) return;
    busy = true;
    asked.add(question);
    find("[data-welcome]")?.remove();
    log.querySelectorAll(".chips").forEach((chips) => chips.remove());

    const bubble = element("p", "question", question);
    const answer = element("div", "answer");
    answer.append(template("loading"));
    log.append(bubble, answer);
    announce.textContent = "Searching…";
    const toBubble = () => {
      log.scrollTop = bubble.offsetTop - log.offsetTop - 16;
    };
    toBubble();

    try {
      const response = await post(dialog.dataset.endpoint!, question).catch(
        (error) => fail(answer, isTimeout(error) ? "slow" : "unreachable"),
      );
      if (!response) return;
      if (response.status === 429) return fail(answer, "limited");
      if (!response.ok) throw new Error(String(response.status));
      show(answer, await response.json());
      // Kept after an error, so the question can be sent again.
      if (input.value.trim() === question) {
        input.value = "";
        updateCount();
      }
    } catch {
      fail(answer, "offline");
    } finally {
      busy = false;
      toBubble();
    }
  }

  function updateCount() {
    count.hidden = input.value.length < COUNT_FROM;
    count.textContent = `${input.value.length}/${input.maxLength}`;
  }

  /** Slides out first: once [open] is gone, the panel has no layout to animate. */
  async function close() {
    if (dialog.classList.contains("closing")) return;
    dialog.classList.add("closing");
    const slide = dialog.getAnimations().map(({ finished }) => finished);
    await Promise.race([Promise.allSettled(slide), wait(CLOSE_LIMIT_MS)]);
    dialog.close();
    dialog.classList.remove("closing");
    dialog.style.removeProperty("--close-time");
    if (!history.state?.assistant) return;
    // Closed without Back: drop the history entry that opening added.
    const left = new Promise((resolve) =>
      addEventListener("popstate", resolve, { once: true }),
    );
    history.back();
    await left;
  }

  addEventListener("popstate", () => {
    if (dialog.open && !history.state?.assistant) void close();
  });

  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    void close();
  });
  input.addEventListener("input", updateCount);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    void ask(input.value.trim());
  });
  dialog.addEventListener("click", (event) => {
    const target = event.target as Element;
    // A click on the dialog element itself is a click on the backdrop.
    if (target === dialog || target.closest("[data-close]")) {
      const link = target.closest<HTMLAnchorElement>("a[data-close]");
      const newTab = event.ctrlKey || event.metaKey || event.shiftKey;
      if (link && !newTab && history.state?.assistant) {
        // Follow the link only after the extra history entry is gone.
        event.preventDefault();
        void close().then(() => location.assign(link.href));
      } else void close();
    }
    const button = target.closest<HTMLElement>("[data-ask]");
    if (!button) return;
    // The button is about to be removed, so focus moves first.
    (finePointer.matches ? input : log).focus();
    void ask(button.dataset.ask!);
  });

  const handle = find<HTMLElement>("[data-drag]");
  let startY: number | undefined;
  let moves: { y: number; at: number }[] = [];
  handle.addEventListener("pointerdown", (event) => {
    if ((event.target as Element).closest("button")) return;
    if (!matchMedia("(max-width: 760px)").matches) return;
    startY = event.clientY;
    moves = [{ y: event.clientY, at: event.timeStamp }];
    handle.setPointerCapture(event.pointerId);
    dialog.style.transition = "none";
  });
  handle.addEventListener("pointermove", (event) => {
    if (startY === undefined) return;
    const drag = Math.max(0, event.clientY - startY);
    moves = moves.filter(({ at }) => event.timeStamp - at < FLICK_WINDOW_MS);
    moves.push({ y: event.clientY, at: event.timeStamp });
    dialog.style.setProperty("--drag", `${drag}px`);
  });
  const release = (event: PointerEvent) => {
    if (startY === undefined) return;
    const drag = event.type === "pointerup" ? event.clientY - startY : 0;
    startY = undefined;
    dialog.style.transition = "";
    const [first] = moves;
    const speed = first
      ? (event.clientY - first.y) / Math.max(event.timeStamp - first.at, 1)
      : 0;
    const height = dialog.offsetHeight;
    if (drag > height * DRAG_TO_CLOSE || (drag > 0 && speed > FLICK_SPEED)) {
      // The panel goes on at the finger's speed.
      const time = (height - drag) / Math.max(speed, 0.01);
      const ms = Math.min(CLOSE_MS.max, Math.max(CLOSE_MS.min, time));
      dialog.style.setProperty("--close-time", `${ms}ms`);
      void close();
    }
    dialog.style.removeProperty("--drag");
  };
  handle.addEventListener("pointerup", release);
  handle.addEventListener("pointercancel", release);
}
