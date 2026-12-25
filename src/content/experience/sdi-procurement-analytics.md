---
cover: ../../assets/diagrams/sdi-procurement-analytics-light.svg
coverDark: ../../assets/diagrams/sdi-procurement-analytics-dark.svg
coverAlt: "Data flow: a Python job logs in to Coupa, scrapes the data tables with BeautifulSoup and saves full CSV loads as a local Bronze layer, validates and cleans them into Silver, and refreshes Power BI as the Gold layer, where DAX KPIs feed weekly, monthly and yearly dashboards for buyers, operations analysts and the site manager; text analysis of free-text requisitions estimates demand, and a python-docx template turns the figures into Word reports."
title: "Operations Analyst · SDI Inc."
summary: "The team's first regular procurement reporting, built on Coupa data with Python and Power BI."
role: "Operations Analyst"
period: "Nov 2023 – Feb 2025"
client: "SDI Inc., Los Angeles, USA"
card:
  company: "SDI Inc."
  role: "Operations Analyst"
  line: "Procurement analytics on Coupa"
  logo: ../../assets/logos/sdi.png
stack: ["Python", "BeautifulSoup", "scikit-learn", "XGBoost", "Power BI", "DAX", "Coupa"]
featured: true
order: 2
---

**At a glance:** 3 Power BI dashboards (weekly, monthly, yearly) · 1 source system with no direct connection · daily spend forecast for 2 sites

- Developed 3 Power BI dashboards, weekly, monthly and yearly. They were the team's first regular procurement reporting, used by buyers, operations analysts and the site manager.
- Coupa had no direct connection, so I built a Python pipeline that extracts the data, cleans it and loads it into Power BI.
- Automated the weekly and monthly Word reports with python-docx, then added written commentary on the results.
- Analysed free-text requisitions by phrase, quantity and value to estimate demand where no material master existed.
- Self-initiated (Jun – Aug 2024): built a [daily spend forecasting model](/projects/procurement-spend-forecasting) for 2 sites to inform purchasing decisions. XGBoost performed best, ahead of Random Forest, Gaussian Process, ARIMA and LSTM/GRU. Company data is not published.

**Technologies:** Python, BeautifulSoup, scikit-learn, XGBoost, Power BI (DAX), Coupa
