---
title: "Business Analyst Lead · Viettel Solutions"
summary: "Data platforms for government and telecommunications clients, leading a team of 10 business analysts."
role: "Business Analyst Lead"
period: "May 2025 – present"
client: "Viettel Solutions"
card:
  company: "Viettel Solutions"
  role: "Business Analyst Lead"
  line: "Data platforms for government and telecommunications"
  logo: ../../assets/logos/viettel.png
stack: ["Kafka", "Debezium", "Spark", "Iceberg", "Trino", "Airflow", "PostgreSQL", "OpenMetadata"]
cover: ../../assets/diagrams/lakehouse-architecture-light.svg
coverDark: ../../assets/diagrams/lakehouse-architecture-dark.svg
coverAlt: "Data flow: 3 live source systems (of 18 planned) are ingested with Debezium CDC into Kafka plus batch loads, orchestrated by Airflow, into an Apache Iceberg lakehouse on HDFS with a Hive Metastore catalog and Bronze, Silver and Gold layers, transformed with Spark SQL and queried with Trino. Master Data Management builds golden records between Silver and Gold. KPI marts in PostgreSQL read only from Gold and serve Superset dashboards (synced from the marts via Kafka CDC) and an AI assistant through MCP, supported by OpenMetadata, data quality rules per layer and Ranger access control."
featured: true
order: 1
---

I lead a team of 10 business analysts: assigning work, reviewing deliverables, assessing performance and recruiting outsourced analysts. I have worked on three data platform engagements.

## 1. Data warehouse and master data platform, government ministry

**At a glance:** 3 systems live of an 18-system programme · 15 live reporting tables · 280+ source tables · 2,000+ KPI and report requirements · 390+ reporting table designs · full client sign-off

**What we delivered.** The first stage joins 3 systems that did not talk to each other into one data platform. It now feeds 15 live reporting tables that senior leaders use. This is the first stage of a programme that covers 18 systems.

**What I did**
- Designed end-to-end pipelines for 280+ source tables, covering ingestion, quality checks, aggregation and data sharing.
- Designed the master data system that matches and merges duplicate records. The 3 systems now share one agreed version of people records and 17 shared reference lists.
- Wrote data-quality and standardisation rules that set faulty records aside and report them back to the source system for correction.
- Worked with data engineers and testers to build the master data system and its test scenarios.
- With the BA team, translated 2,000+ KPI and report requirements into business definitions and 390+ reporting table designs. The client signed off all of them.

**Technologies:** Kafka, Debezium, Spark SQL, Iceberg, HDFS, Hive Metastore, Trino, Airflow, PostgreSQL, Ranger, OpenMetadata

## 2. Data lakehouse, national public-sector body (design phase)

**At a glance:** 15+ systems planned · first stage 4 systems and 91 source tables · 90 headline KPIs · 252 supporting detail views

- Defined the requirements and solution design for a platform that will replace KPIs compiled by hand. It starts with 4 systems and 91 source tables and is planned to connect 15+ systems.
- With the BA team and the client, developed 90 headline KPIs and 252 supporting detail views for a leadership dashboard, including new KPIs the team proposed.
- Designed a central text recognition (OCR) process with an AI platform, so scanned documents become searchable.
- Designed a semantic model of shared KPI definitions, so dashboards and AI tools return the same figures.

**Technologies:** Debezium, Kafka, Spark, Iceberg, MinIO, Polaris, Trino, StarRocks, Airflow, Ranger, Keycloak, MCP

## 3. Data lake upgrade proposal, telecommunications operator in Latin America (Dec 2026)

- Assessed the client's Hadoop data lake and its daily billing ingestion jobs, and compared upgrade options.
- Contributed to a phased proposal covering platform migration, daily data-quality checks, access control and a customer-churn pilot.

**Technologies:** Hadoop, Spark, Hive, HBase, NiFi, Kafka, Kerberos, Ranger, Trino, MLflow

*Client and project names are not shown.*
