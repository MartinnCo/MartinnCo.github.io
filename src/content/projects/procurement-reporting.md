---
title: "Procurement reporting on Coupa data"
card: { title: "Procurement Reporting on Coupa", label: "SDI Inc." }
summary: "The team's first regular procurement reporting, from a Python pipeline to Power BI dashboards and Word reports."
role: "Operations Analyst"
status: "Completed"
period: "Jun 2024 – Oct 2024"
start: "2024-06"
end: "2024-10"
employer: sdi-procurement-analytics
context: "Work at SDI Inc. · company data not published"
stack: ["Python", "BeautifulSoup", "Power BI", "DAX", "Coupa", "python-docx"]
repo: ""
cover: ../../assets/diagrams/sdi-procurement-analytics-light.svg
coverDark: ../../assets/diagrams/sdi-procurement-analytics-dark.svg
coverAlt: "Data flow: a Python job logs in to Coupa, scrapes the data tables with BeautifulSoup and saves full CSV loads as a local Bronze layer, validates and cleans them into Silver, and refreshes Power BI as the Gold layer, where DAX KPIs feed weekly, monthly and yearly dashboards for buyers, operations analysts and the site manager; text analysis of free-text requisitions estimates demand, and a python-docx template turns the figures into Word reports."
glance:
  - { value: "3", label: "Power BI dashboards" }
  - { value: "1", label: "Source system, no direct connection" }
---

## What I did

- Developed 3 Power BI dashboards, weekly, monthly and yearly. They were the team's first regular procurement reporting, used by buyers, operations analysts and the site manager.
- Coupa had no direct connection, so I built a Python pipeline that extracts the data, cleans it and loads it into Power BI.
- Automated the weekly and monthly Word reports with python-docx, then added written commentary on the results.
- Analysed free-text requisitions by phrase, quantity and value to estimate demand where no material master existed.
