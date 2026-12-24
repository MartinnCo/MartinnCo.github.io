---
title: "Hanoi GeoLakehouse: Urban Growth Forecasting"
card: { title: "Hanoi GeoLakehouse", label: "In progress · GIS" }
summary: "A geospatial lakehouse to predict which land in Hanoi is likely to urbanise next."
status: "In progress"
stage: "Design done · data ingestion next"
period: "Nov 2026 – present"
stack: ["PostGIS", "Apache Iceberg (PyIceberg)", "DuckDB", "H3", "Google Earth Engine", "LightGBM (planned)", "Python (uv)"]
repo: "https://github.com/MartinnCo/hanoi-geolakehouse"
featured: true
cover: ../../assets/diagrams/hanoi-geolakehouse-light.svg
coverDark: ../../assets/diagrams/hanoi-geolakehouse-dark.svg
coverAlt: "Planned flow: open data (Sentinel-2 and Dynamic World, WorldPop, SRTM, OpenStreetMap, land-use plan) aggregated onto H3 hexagons in Google Earth Engine, landed raw, loaded through PostGIS into Iceberg Bronze, Silver and Gold, turned into an H3 feature store in DuckDB, and modelled with LightGBM to map urban growth for 2030 and 2035 against the land-use plan."
order: 5
---

## Question

Which areas of Hanoi are most likely to become built-up by 2030 and 2035, and how do those predictions compare with the city's land-use plan?

## Plan

Satellite and open geospatial data land in a Bronze/Silver/Gold lakehouse. Land is aggregated onto an H3 hexagon grid, features are built per cell, and a LightGBM model (with a logistic baseline and spatial cross-validation) predicts urban growth.

## Progress

- [x] Reproducible environment: Python with uv, PostGIS, DuckDB, PyIceberg, environment check script.
- [x] Repository structure, central configuration and data-flow diagrams (level 0 and 1) in Mermaid.
- [x] Key design decisions logged, including keeping a raw landing zone and aggregating raster data onto the H3 grid in Google Earth Engine.
- [ ] Source schema in PostGIS
- [ ] Bronze, Silver and Gold tables
- [ ] Ingestion and data quality
- [ ] H3 feature store
- [ ] Forecast model and 2030/2035 maps
