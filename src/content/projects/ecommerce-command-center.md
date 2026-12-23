---
title: "E-Commerce & Smart Logistics Command Center"
summary: "A three-page Power BI operations dashboard on a synthetic star schema, built with Claude Code."
status: "In progress"
stage: "Data model and report plan done · report build next"
period: "May 2026"
context: "Personal project · synthetic data"
stack: ["Python", "pandas", "Power BI", "DAX", "PBIP/PBIR", "Power BI Modeling MCP", "Claude Code"]
repo: ""
cover: ../../assets/diagrams/ecommerce-command-center-light.svg
coverDark: ../../assets/diagrams/ecommerce-command-center-dark.svg
coverAlt: "Build flow: five CSV source tables (fact_orders, dim_date, dim_customer, dim_product, dim_region) modelled as a star schema, loaded into a Power BI semantic model with DAX measures and a three-page PBIR report, built with Claude Code through the Power BI Modeling MCP server and PBIR JSON."
featured: true
order: 5
---

## Context

An operations dashboard for a Vietnamese e-commerce company that sells through an app, a website and a B2B channel and delivers through six regional hubs. It answers three questions:

1. Are we growing profitably?
2. Who buys, and what drives margin?
3. Are we delivering on time?

## Data

All data is synthetic. A Python script generates a star schema (fact_orders and four dimensions) with business rules built in: seasonality, a Pareto spread of customers and products, SLAs that differ by hub, and returns linked to late delivery.

## Build

Built with Claude Code. The semantic model and DAX measures are edited through the Power BI Modeling MCP server. Report pages are written as PBIR JSON from a layout plan and checked by a layout script.

## Pages

- Executive Command Center
- Sales & Customer Intelligence
- Logistics & SLA Performance
