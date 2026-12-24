---
cover: ../../assets/diagrams/minth-manufacturing-analytics-light.svg
coverDark: ../../assets/diagrams/minth-manufacturing-analytics-dark.svg
coverAlt: "Data flow: Plex ERP data for sales, purchasing, production, inventory and finance pulled by automated SQL extraction into a Power BI production dashboard measuring efficiency for about 20 work centers, a finance dashboard with purchase-order expense and shipment revenue by customer, and material usage analysis feeding the MRP plan."
title: "Manufacturing Analytics on ERP Data"
summary: "Faster, more reliable reporting for sales, production and inventory planning at an automotive parts plant."
role: "Business Analyst"
period: "Sep 2022 – Sep 2023"
client: "Minth Tennessee International, Lewisburg, TN"
card:
  company: "Minth"
  role: "Business Analyst"
  line: "Manufacturing analytics on Plex ERP"
  logo: ../../assets/logos/minth.png
stack: ["SQL", "Power BI", "ERP data", "MRP planning", "Plex ERP"]
featured: true
order: 3
---

## Context

An automotive parts plant ran sales, purchasing, production and inventory on Plex ERP. Reports were built by extracting data manually, so production and sales KPIs arrived late, and material planning relied on numbers that were already out of date.

## My role

As Business Analyst I sat between the operations teams and the data: automating extraction, building KPI dashboards, and analysing material usage for planning.

## What I built

1. **Automated SQL extraction workflows** that replaced manual data pulls, so reports refreshed close to real time instead of on a manual schedule.
2. **Two Power BI dashboards.** Production: efficiency for about 20 work centers, including injection molding, chroming, painting and assembly. Finance: expense from purchase orders and revenue from shipments by customer.
3. **Material usage analysis** feeding MRP planning, to align what the system expected with what production actually consumed.

## Approach

- **Fix the data supply before the dashboards.** Automated extraction came first, so every dashboard sat on the same refreshed data.
- **Tie analysis to a planning decision.** Material usage analysis was framed around the MRP plan, not as a standalone report.
- **Speak finance and operations.** The same data had to answer production questions on the shop floor and expense and revenue questions in finance.

## The hard part: one efficiency measure for 20 work centers

Each work center ran different parts with different cycle times, so raw output could not be compared across, say, molding and assembly. Efficiency rate = (units produced × standard cycle time per unit) ÷ actual hours worked, in the same time unit, × 100%. In plain terms: the standard time the output should have taken, divided by the time it actually took. That put every work center on the same scale.

## Outcomes

- Recurring reports moved from manual extraction to automated, near real-time refresh.
- Sales and production KPIs became available in shared dashboards instead of separate spreadsheets.
- MRP planning was supported by analysis of actual material usage.

## What I learned

In manufacturing, a report is only useful if it arrives before the planning meeting. Speed of data was worth as much as depth of analysis.
