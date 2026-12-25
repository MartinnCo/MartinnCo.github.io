---
title: "End-to-End Azure Data Pipeline"
card: { title: "Azure Data Pipeline", label: "Self-study" }
summary: "Self-built end-to-end pipeline on Azure: on-premises SQL Server into a Bronze/Silver/Gold data lake, transformed with Databricks and served through Synapse to Power BI."
period: "Feb 2024 – Mar 2024"
start: "2024-02"
end: "2024-03"
context: "Guided self-study"
stack: ["SQL Server", "Azure Data Factory", "Data Lake Storage Gen2 / Blob", "Azure Databricks (PySpark)", "Azure Synapse Analytics", "Power BI", "Azure Key Vault", "Microsoft Entra ID"]
repo: ""
cover: ../../assets/diagrams/azure-data-pipeline-light.svg
coverDark: ../../assets/diagrams/azure-data-pipeline-dark.svg
coverAlt: "Azure data pipeline: on-premises SQL Server copied by Data Factory into Data Lake Storage Gen2, Databricks notebooks transforming Bronze to Silver to Gold, Synapse SQL views and PySpark on Gold for Power BI, with Entra ID and Key Vault for security."
---

## What I built

- **Source:** restored the AdventureWorks sample on an on-premises SQL Server and created a login with read access for the pipeline.
- **Ingestion:** a Data Factory pipeline uses Lookup and ForEach to copy every table into Bronze, a Data Flow filters data, and steps are chained on success and failure.
- **Storage:** a storage account with Data Lake Gen2 / Blob containers for Bronze, Silver and Gold; chose redundancy and access tiers, and controlled access with IAM.
- **Transformation:** Databricks PySpark notebooks, run from Data Factory, clean Bronze into Silver and shape Silver into Gold.
- **Serving:** a Synapse workspace on the lake; a stored procedure creates SQL views over Gold, and PySpark on a Spark pool (sized down for small files) is used for exploration.
- **Reporting:** Power BI reports read the Synapse views.
- **Security:** SQL credentials and keys stored in Key Vault; access through Entra ID roles and groups.
