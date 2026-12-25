---
title: "Portfolio Risk Lab: Monte Carlo VaR"
card: { title: "Portfolio Risk Lab", label: "Monte Carlo VaR" }
summary: "How much could a stock portfolio lose in a day or a month? Four ways to estimate it, each tested against 2,479 days of real market history."
status: "Completed"
period: "Nov – Dec 2026"
start: "2026-11"
end: "2026-12"
context: "Personal project · real market data"
stack: ["Python (uv)", "NumPy", "SciPy", "Apache Iceberg (PyIceberg)", "pandas", "PyArrow", "Plotly", "pytest", "Claude", "Git"]
repo: "https://github.com/MartinnCo/portfolio-risk-lab"
cover: ../../assets/projects/portfolio-risk-lab/report-light.png
coverDark: ../../assets/projects/portfolio-risk-lab/report-dark.png
coverAlt: "Top of the risk report, titled How much could this stock portfolio lose? Four cards show a 99% one-day VaR of 3.29%, a 99% 21-day VaR of 12.17%, a rise of 1.51 times if all correlations go to 0.8, and a fall of 35.5% in the 2020 COVID crash."
diagrams:
  - image: ../../assets/diagrams/portfolio-risk-lab-light.svg
    imageDark: ../../assets/diagrams/portfolio-risk-lab-dark.svg
    alt: "Data flow: daily prices for seven US stocks and SPY from yfinance, kept as append-only raw batches with a manifest, stored in Iceberg Bronze, Silver and Gold, used by a risk engine that estimates VaR and CVaR with historical, parametric and Monte Carlo methods, then backtested on 2,479 days with the Kupiec and Christoffersen tests, and summarised in a one-page HTML report."
    caption: "How the data flows"
results:
  points:
    - "No method passed all four backtests. That is the main finding, and the pass rule was fixed before the results were seen."
    - "The bell curve is too optimistic: its 99% limit was broken 53 times in 2,479 days, against about 25 expected."
    - "Historical was the least wrong over one day, with 27 breaks. Over 21 days it was the weakest at 99%, though that sample has only 118 periods."
    - "Equal money is not equal risk: each stock is 14.3% of the portfolio, but TSLA carries 33.8% of the risk and KO 1.6%."
  statsTitle: "Key numbers, with data up to 6 November 2026:"
  stats:
    - { value: "12.17% → 18.42%", label: "99% 21-day VaR if all correlations rise to 0.8" }
    - { value: "3.29%", label: "99% 1-day VaR (historical)" }
    - { value: "0 of 4", label: "Methods that passed every test" }
    - { value: "33.8%", label: "TSLA’s share of the risk" }
    - { value: "−35.5%", label: "2020 crash, today’s weights" }
  note: "A learning project on seven well-known US stocks, so the past looks better than it would have to a real investor. It does not forecast prices and is not investment advice. A backtest does not guarantee future results."
gallery:
  - image: ../../assets/projects/portfolio-risk-lab/backtest-light.png
    imageDark: ../../assets/projects/portfolio-risk-lab/backtest-dark.png
    alt: "Line chart of daily portfolio returns from 2017 to 2026 with the 99% historical VaR as a stepped line. Red dots mark the 27 days when the loss was larger than VaR, with clusters in 2018, 2020 and 2022."
    caption: "Backtest: the breaks come in clusters, because a 500-day window reacts slowly"
  - image: ../../assets/projects/portfolio-risk-lab/fan-chart-light.png
    imageDark: ../../assets/projects/portfolio-risk-lab/fan-chart-dark.png
    alt: "Fan chart of 100,000 simulated portfolio returns over 21 trading days. The range widens each day, and the worst 1% line reaches a loss of 12.17% on day 21."
    caption: "Monte Carlo: 100,000 simulated months"
  - image: ../../assets/projects/portfolio-risk-lab/correlation-stress-light.png
    imageDark: ../../assets/projects/portfolio-risk-lab/correlation-stress-dark.png
    alt: "Bar chart of Monte Carlo Student-t VaR now and with every correlation at 0.8. The 99% 21-day VaR grows from 12.17% to 18.42%, and the 99% one-day VaR from 3.08% to 4.84%."
    caption: "Stress: what if all the stocks start to move together?"
  - image: ../../assets/projects/portfolio-risk-lab/risk-share-light.png
    imageDark: ../../assets/projects/portfolio-risk-lab/risk-share-dark.png
    alt: "Bar chart of each stock's share of the parametric VaR: TSLA 33.8%, NVDA 22.7%, AAPL 14.8%, MSFT 13.2%, JPM 10.7%, PEP 3.3%, KO 1.6%."
    caption: "Risk share: equal money, unequal risk"
---

## Question

Value at Risk (VaR) is a loss limit that should be broken only 5% or 1% of the time. For an equal-weight portfolio of seven US stocks, how large is that limit over one day and one month, and which way of estimating it can be trusted?

**[Open the live report](https://martinnco.github.io/portfolio-risk-lab/report/)** to see the full answer on one page, or read the [Validation notes](https://github.com/MartinnCo/portfolio-risk-lab/blob/main/docs/validation.md).

## What I built

- **A small lakehouse.** 23,840 daily price rows from 2015 to November 2026, in Iceberg Bronze, Silver and Gold tables. Raw downloads are never overwritten, and a rerun adds no duplicates. Extreme days are flagged and kept, because they are what VaR measures.
- **Four VaR methods.** Historical, parametric, and Monte Carlo with correlated normal and Student-t returns, using 100,000 paths and a fixed seed.
- **A backtest with no look-ahead.** Each forecast uses only the 500 trading days known at that time. An automated test changes all future prices and checks that no forecast moves.
- **Stress tests.** Every correlation raised to 0.8, and the 2020 and 2022 crises replayed with today's weights.
- **A report generated from the data.** Every number is read from the Gold tables, and none is typed by hand. The project has 186 passing tests.

## How I worked with Claude

I set the questions, scope and pass rules, approved each plan, and ran the project on real data. Claude Code wrote the code and tests, and a separate Claude chat reviewed the code and numbers and taught me the methods.

## What comes next

All four methods weigh the last 500 days equally, so they notice a storm late. A volatility model such as GARCH, which reacts faster, is the natural next step.
