---
title: "Semantic Studio"
card: { title: "Semantic Studio", label: "In progress · Semantic layer" }
summary: "A browser studio for defining KPIs once and using the same number everywhere. It joins tables on a diagram, checks the model against the data, and blocks publishing while errors remain."
status: "In progress"
period: "Dec 2026 – present"
context: "Personal project · synthetic data"
stack: ["Semantic layer", "Data modelling", "SQL", "JavaScript", "Python"]
repo: ""
featured: true
cover: ../../assets/projects/semantic-studio/overview.webp
coverAlt: "Studio overview for the HR sample model: headcount of 2,155, 8 of 8 saved questions matching, 11 tables, 20 joins and 20 KPIs"
diagrams:
  - image: ../../assets/diagrams/semantic-studio-process-model-light.svg
    imageDark: ../../assets/diagrams/semantic-studio-process-model-dark.svg
    alt: "Process model: data becomes a verified KPI, a check gate decides whether the model can be published, and consumers read dashboards, ask questions and reuse the model."
    caption: "Process model"
  - image: ../../assets/diagrams/semantic-studio-architecture-light.svg
    imageDark: ../../assets/diagrams/semantic-studio-architecture-dark.svg
    alt: "Architecture: today everything runs in the browser; a Flask API, PostgreSQL and a self-hosted chatbot model are planned."
    caption: "Architecture: the current version needs no server. Files are read, stored (IndexedDB) and computed in the browser, so the data stays on the computer."
results:
  heading: "How the numbers are checked"
  points:
    - "1,904 HR and 978 retail queries compared with DuckDB running the SQL the Studio writes: no differences (24 Dec 2026)."
    - "A separate Python script computes the 20 HR KPIs without reading the model."
    - "Expected answers are saved with the model, so an edit that changes a number shows up."
  statsTitle: "At a glance:"
  stats:
    - { value: "20", label: "KPIs in the HR sample model" }
    - { value: "159,990", label: "Rows of synthetic HR data" }
    - { value: "9", label: "Checks before publishing" }
    - { value: "2,882", label: "Test queries, no differences from DuckDB" }
  note: "All sample data is synthetic: 11 HR tables, 159,990 rows, 36 months."
gallery:
  - image: ../../assets/projects/semantic-studio/model.webp
    alt: "Model page: 11 tables and 20 joins on a diagram, with fact tables in the middle and dimension tables on both sides."
    caption: "Model the data on a diagram: drag from one field to another, or accept a suggested join"
  - image: ../../assets/projects/semantic-studio/kpi.webp
    alt: "KPI editor for Headcount, written as a sentence: distinct count of employee code in month-end headcount, on the last date of the period. The result, 2,155, is shown beside it by month and by center."
    caption: "Define a KPI as a sentence, with its result beside it"
  - image: ../../assets/projects/semantic-studio/checks-blocked.webp
    alt: "Checks page titled 1 error blocking publishing. A join to position history turns 2,155 rows into 2,603, and the other checks shown have passed."
    caption: "Block wrong numbers: one join that double counts stops publishing"
  - image: ../../assets/projects/semantic-studio/impact.webp
    alt: "Impact page: losing the employee version key affects 24 parts, with lines from the field to 4 joins and 20 KPIs."
    caption: "See the impact before a change"
  - image: ../../assets/projects/semantic-studio/dashboard-light.webp
    imageDark: ../../assets/projects/semantic-studio/dashboard.webp
    alt: "HR dashboard for 2026: headcount 2,155, female ratio 37.6%, turnover rate 11.6% and 25.1 average training hours, above a line chart of month-end headcount."
    caption: "Dashboards are built from the model's KPIs"
  - image: ../../assets/projects/semantic-studio/ask.webp
    alt: "Ask page: the question Headcount by center in 2026 is answered with a bar chart, a Reviewed label and the SQL behind it."
    caption: "Ask, and see the source: KPI, review status and SQL"
  - image: ../../assets/projects/semantic-studio/verification.webp
    alt: "Verification page: 8 of 8 saved questions return the expected result, listed with expected and current values."
    caption: "Verification: saved questions and their expected answers"
  - image: ../../assets/projects/semantic-studio/phone-overview.webp
    alt: "Studio overview on a phone."
    caption: "Overview on a phone"
  - image: ../../assets/projects/semantic-studio/phone-kpi.webp
    alt: "KPI editor on a phone."
    caption: "KPI editor on a phone"
  - image: ../../assets/projects/semantic-studio/phone-dashboard.webp
    alt: "HR dashboard on a phone."
    caption: "Dashboard on a phone"
order: 1
---

## The problem

In the HR sample, month-end headcount has one row per employee. Joined to position history, 2,155 rows become 2,603, because an employee who changed jobs has several history rows. Counts, sums and averages then include those people more than once. The query runs, the chart looks normal, and the number is wrong.

When every report writes its own SQL, the same mistake repeats and is hard to spot. Semantic Studio keeps joins, KPI definitions and allowed breakdowns in one model, and every chart or answer is computed from it.

## How it works

1. The designer adds CSV or Excel files. The Studio detects types and keys.
2. The designer joins tables on a diagram and defines KPIs as sentences. The Studio computes each result and writes its SQL.
3. Each KPI is reviewed. Ask only uses reviewed or certified KPIs.
4. Nine checks run on the data. An error blocks publishing and sends the designer back to the join or the KPI.
5. Publishing freezes a version that can be restored. The model exports as YAML.

## What it does

- **Model the data on a diagram.** Drag from one field to another to join tables, or accept a suggested join.
- **Define a KPI as a sentence.** For example: "Distinct count of employee code in month-end headcount, on the last date of the period." Ratios, formulas and monthly averages work too.
- **Block wrong numbers.** Checks catch double counting, ambiguous joins, missing fields, rates that are summed, and saved questions whose answer has changed.
- **See the impact before a change.** Simulate losing a field and trace the joins, KPIs, charts and questions that depend on it.
- **Use the numbers.** Dashboards are built from the model's KPIs. A second sample, retail sales, runs on the same engine.
- **Ask, and see the source.** Each answer shows its KPI, review status and SQL. If no KPI matches, it says so. Matching uses keywords today, not an AI model.

## Next

- Flask API and a PostgreSQL connection
- Chatbot on a self-hosted Hugging Face model
- Sign-in and user roles

## How it was built

I defined the problem, the model rules, the nine checks and how results are verified. Claude Code wrote the code and tests.
