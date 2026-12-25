---
title: "Data warehouse and master data platform, government ministry"
card: { title: "Ministry Data Warehouse & Master Data", label: "Viettel Solutions" }
summary: "One data platform for systems that did not talk to each other, with master data, quality rules and reporting tables senior leaders use."
role: "Business Analyst Lead"
period: "May 2025 – present"
start: "2025-05"
employer: enterprise-lakehouse
context: "Client work · names not shown"
stack: ["Kafka", "Debezium", "Spark SQL", "Iceberg", "HDFS", "Hive Metastore", "Trino", "Airflow", "PostgreSQL", "Ranger", "OpenMetadata"]
repo: ""
cover: ../../assets/diagrams/lakehouse-architecture-light.svg
coverDark: ../../assets/diagrams/lakehouse-architecture-dark.svg
coverAlt: "Data flow: 3 live source systems (of 18 planned) are ingested with Debezium CDC into Kafka plus batch loads, orchestrated by Airflow, into an Apache Iceberg lakehouse on HDFS with a Hive Metastore catalog and Bronze, Silver and Gold layers, transformed with Spark SQL and queried with Trino. Master Data Management builds golden records between Silver and Gold. KPI marts in PostgreSQL read only from Gold and serve Superset dashboards (synced from the marts via Kafka CDC) and an AI assistant through MCP, supported by OpenMetadata, data quality rules per layer and Ranger access control."
glance:
  - { value: "3 of 18", label: "Systems live" }
  - { value: "15", label: "Live reporting tables" }
  - { value: "280+", label: "Source tables" }
  - { value: "2,000+", label: "KPI and report requirements" }
  - { value: "390+", label: "Reporting table designs" }
  - { value: "17", label: "Shared reference lists" }
---

## What we delivered

The first stage joins 3 systems that did not talk to each other into one data platform. It now feeds 15 live reporting tables that senior leaders use. This is the first stage of a programme that covers 18 systems.

## What I did

- Designed end-to-end pipelines for 280+ source tables, covering ingestion, quality checks, aggregation and data sharing.
- Designed the master data system that matches and merges duplicate records. The 3 systems now share one agreed version of people records and 17 shared reference lists.
- Wrote data-quality and standardisation rules that set faulty records aside and report them back to the source system for correction.
- Worked with data engineers and testers to build the master data system and its test scenarios.
- With the BA team, translated 2,000+ KPI and report requirements into business definitions and 390+ reporting table designs. The client signed off all of them.
