---
title: "E-Commerce & Smart Logistics Command Center"
card: { title: "E-Commerce & Smart Logistics Command Center", label: "Power BI dashboard" }
summary: "A three-page Power BI dashboard for a fictional Vietnamese e-commerce and logistics business, built end to end on synthetic data."
status: "Completed"
period: "May 2026"
start: "2026-05"
end: "2026-05"
context: "Personal project · synthetic data"
stack: ["Power BI Desktop (PBIP, PBIR, TMDL)", "DAX", "Power Query", "Python (pandas, numpy)", "Power BI Modeling MCP", "Claude", "Git"]
repo: "https://github.com/MartinnCo/powerbi-command-center"
cover: ../../assets/projects/ecommerce-command-center/executive.png
coverAlt: "Executive Command Center page: KPI cards for net revenue, gross margin, orders, on-time delivery and average order value, with charts of revenue and profit versus prior year, revenue by region, top categories and channel share."
diagrams:
  - image: ../../assets/diagrams/ecommerce-command-center-light.svg
    imageDark: ../../assets/diagrams/ecommerce-command-center-dark.svg
    alt: "Build flow: five CSV source tables (fact_orders, dim_date, dim_customer, dim_product, dim_region) modelled as a star schema, loaded into a Power BI semantic model with DAX measures and a three-page PBIR report, built with Claude Code through the Power BI Modeling MCP server and PBIR JSON."
    caption: "How it was built"
results:
  points:
    - "3 pages, 47 visuals and 28 DAX measures."
    - "Every measure matches the generator’s benchmarks."
    - "Each page loads in under 0.8 s in Power BI Desktop, and every DAX query runs in under 100 ms."
  statsTitle: "What the dashboard shows, 2025 → 2026:"
  stats:
    - { value: "$1.60M → $1.81M", label: "Net revenue (+13.2%)" }
    - { value: "22.2%", label: "Gross margin" }
    - { value: "10,000", label: "Orders" }
    - { value: "$375", label: "Average order value" }
    - { value: "87.2%", label: "On-time delivery" }
  note: "All figures come from synthetic data generated for this project. They are not real business results."
gallery:
  - image: ../../assets/projects/ecommerce-command-center/sales-customer.png
    alt: "Sales and Customer Intelligence page: KPI cards, a weekday by channel revenue heatmap, a discount versus margin scatter by category, a segment and tier matrix, and monthly active customers with average order value."
    caption: "Sales & Customer Intelligence: who buys, and what drives margin?"
  - image: ../../assets/projects/ecommerce-command-center/logistics-sla.png
    alt: "Logistics and SLA Performance page: KPI cards, an SLA gauge, average delivery hours versus target by hub, late and return rate by region, and weekly delivery hours versus target."
    caption: "Logistics & SLA Performance: are we delivering on time?"
---

## Problem

The leadership of an e-commerce company that sells through an app, a website and a B2B channel, and delivers through six regional hubs, needs three answers in under a minute each: Are we growing profitably? Who buys, and what drives margin? Are we delivering on time? Each page of the dashboard answers one of these questions.

## What I built

- **Synthetic data in Python.** A Star Schema generated with a fixed seed: 10,000 orders, 1,000 customers, 150 products, 6 regions and 730 days. It simulates seasonality, channel habits by weekday, Pareto concentration, SLA-driven delays, and their effect on returns and ratings. A validation script checks keys and business rules.
- **Semantic model.** `fact_orders` with four dimensions, all one-to-many and single-direction. 28 DAX measures, each with a display folder, description and format string, edited through the Power BI Modeling MCP server.
- **Report as code.** A layout plan defines every visual. A build script turns it into Power BI Project (PBIR) files for 3 pages and 47 visuals, and a checker tests for overlaps, spacing and missing fields.
- **Futuristic dark theme**, with one accent glow per page on the most important visual.
- **Built with Claude as a pair-builder**, in seven phases with a human check after each one. Every measure was validated with DAX queries against the data generator's benchmarks before it went on a page.
