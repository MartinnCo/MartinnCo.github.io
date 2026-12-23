---
title: "Portfolio Risk Lab: Monte Carlo VaR"
summary: "Measuring how much a stock portfolio could lose, with historical, parametric and Monte Carlo methods."
status: "In progress"
stage: "Foundations done · ingestion pipeline next"
period: "Nov 2026 – present"
stack: ["Python (uv)", "pandas", "NumPy", "DuckDB", "Apache Iceberg (PyIceberg)", "pytest"]
repo: "https://github.com/MartinnCo/portfolio-risk-lab"
featured: false
cover: ../../assets/diagrams/portfolio-risk-lab-light.svg
coverDark: ../../assets/diagrams/portfolio-risk-lab-dark.svg
coverAlt: "Planned flow: daily prices for seven US stocks and SPY from yfinance, kept as raw batches with a manifest, stored in Iceberg Bronze, Silver and Gold, a DuckDB and NumPy risk engine estimating VaR and CVaR with historical, parametric and Monte Carlo methods, then backtesting with Kupiec and Christoffersen tests and a one-page HTML risk report."
order: 3
---

## Question

For a portfolio of US stocks benchmarked against SPY, how large could a one-day or one-month loss be at 95% and 99% confidence, and which estimation method holds up best in a backtest?

## Progress

- [x] Environment and repository, with data kept out of git.
- [x] Daily prices since 2015 for the default portfolio, landed as raw batches with a manifest.
- [x] Exploratory analysis: simple and log returns, volatility and annualisation, covariance, correlation and drawdown.
- [x] Bronze, Silver and Gold table schemas in Iceberg, a generated data dictionary, lineage and traceability docs, with 29 passing unit tests.
- [ ] Idempotent ingestion and cleaning pipeline
- [ ] Historical and parametric VaR, CVaR
- [ ] Monte Carlo VaR (correlated simulation, convergence, stress scenarios)
- [ ] VaR backtesting and a one-page risk report
