---
title: "Data lakehouse, national public-sector body"
card: { title: "Public-Sector Data Lakehouse", label: "Viettel Solutions" }
summary: "Requirements and solution design for a lakehouse that will replace KPIs compiled by hand."
role: "Business Analyst Lead"
status: "In progress"
period: "Nov 2026 – present"
start: "2026-11"
employer: enterprise-lakehouse
context: "Client work · design phase · names not shown"
stack: ["Debezium", "Kafka", "Spark", "Iceberg", "MinIO", "Polaris", "Trino", "StarRocks", "Airflow", "Ranger", "Keycloak", "MCP"]
repo: ""
cover: ../../assets/diagrams/public-sector-lakehouse-light.svg
coverDark: ../../assets/diagrams/public-sector-lakehouse-dark.svg
coverAlt: "Planned data flow: 4 systems first, of 15 or more planned, load through Debezium and Kafka into an Apache Iceberg lakehouse on MinIO with a Polaris catalog. Scanned documents pass through a central text recognition process. Trino and StarRocks serve a semantic model of shared KPI definitions, which feeds a leadership dashboard and AI tools."
glance:
  - { value: "15+", label: "Systems planned" }
  - { value: "4", label: "Systems in the first stage" }
  - { value: "91", label: "Source tables, first stage" }
  - { value: "90", label: "Headline KPIs" }
  - { value: "252", label: "Supporting detail views" }
---

## What I did

- Defined the requirements and solution design for a platform that will replace KPIs compiled by hand. It starts with 4 systems and 91 source tables and is planned to connect 15+ systems.
- With the BA team and the client, developed 90 headline KPIs and 252 supporting detail views for a leadership dashboard, including new KPIs the team proposed.
- Designed a central text recognition (OCR) process with an AI platform, so scanned documents become searchable.
- Designed a semantic model of shared KPI definitions, so dashboards and AI tools return the same figures.
