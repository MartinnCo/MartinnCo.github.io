---
title: "Auckland GeoLakehouse: Urban Growth Forecast"
card: { title: "Auckland GeoLakehouse", label: "GIS · urban growth" }
summary: "Where will Auckland build next, and does that match the plan? A geospatial lakehouse and a LightGBM forecast on H3 hexagons, tested on a later period."
status: "Completed"
stage: "Version 1"
period: "Nov – Dec 2026"
start: "2026-11"
end: "2026-12"
context: "Personal project · open data"
stack: ["PostGIS", "Apache Iceberg (PyIceberg)", "DuckDB", "H3", "GeoPandas", "Google Earth Engine", "LightGBM", "scikit-learn", "Python (uv)"]
repo: "https://github.com/MartinnCo/auckland-geolakehouse"
cover: ../../assets/diagrams/auckland-geolakehouse-light.svg
coverDark: ../../assets/diagrams/auckland-geolakehouse-dark.svg
coverAlt: "Open data for mainland Auckland: Dynamic World land cover and NASADEM terrain, aggregated onto an H3 hexagon grid in Google Earth Engine, plus Auckland Unitary Plan zones, Auckland Council flood plains and OpenStreetMap railway stations. Files land in a raw zone, vector layers load into a PostGIS source schema, and data moves through Apache Iceberg Bronze, Silver and Gold tables into an H3 feature store queried with DuckDB. LightGBM, compared with a logistic regression and a simple built-share rule and tested on a later period, forecasts urban growth for 2030 and 2035, compared with plan zones, flood plains and rail access."
results:
  points:
    - "LightGBM found 58% of the new urban cells in its top 555, against 39% for a logistic regression and 31% for a simple rule. It was tested on 2020 to 2023, a period it had not seen."
    - "Of 367 cells that became urban between 2017 and 2023, 150 are mainly in residential zones and 93 mainly in rural zones."
    - "44% of the new urban cells have at least a tenth of their area in a flood plain, against 35% of all land cells."
    - "Only 13% of the new urban cells are within 2 km of a railway station, against 39% of the cells that were already urban in 2017."
  statsTitle: "Key numbers (accuracy measured on 2020 to 2023):"
  stats:
    - { value: "0.277", label: "Average precision, LightGBM (logistic 0.122)" }
    - { value: "58%", label: "New urban cells found in the top 555" }
    - { value: "~40,600", label: "H3 cells, resolution 9" }
    - { value: "231 of 520", label: "Forecast cells to 2035 in mainly rural zones" }
  note: "The forecast is probably too high: in the test period the model expected 259 new urban cells and 111 were observed. Use the map to compare places, not to count cells. Labels come from satellite land cover, not surveys, and the model does not know plan zones, consents or infrastructure."
gallery:
  - image: ../../assets/projects/auckland-geolakehouse/growth-map.png
    alt: "Two maps of mainland Auckland on H3 hexagons. Left: cells already urban in 2017 in grey and new urban cells from 2017 to 2023 in red, spread around the edges of the city, most in the south and north-west. Right: the chance that a cell becomes urban by 2035, highest in the south around the existing edge."
    caption: "Observed growth 2017 to 2023, and the forecast to 2035"
---

## Question

Which parts of mainland Auckland will change from non-built to built in 2025–2030 and 2030–2035, and does that match the Auckland Unitary Plan? Two side questions: how much new development lies in flood plains, and how close is it to a railway station?

## What I built

- **A geospatial lakehouse.** Open data lands in a raw zone, vector layers load into PostGIS, and everything moves through Apache Iceberg Bronze, Silver and Gold tables. Silver fixes coordinate systems, geometry and water cells; Gold holds one row per H3 cell.
- **H3 hexagons as the unit.** About 40,600 cells at resolution 9, each about 0.11 km². Google Earth Engine aggregates 10 m land cover and terrain onto the grid.
- **A clear label.** A cell becomes urban when its built share, as a three-year median, crosses 50% and grows by at least 15 points.
- **A fair test.** Trained on 2017 to 2020, tested on 2020 to 2023 with no shared images, plus spatial cross-validation. LightGBM is compared with a logistic regression and a rule that ranks cells by built share. Plan zones are kept out of the model, so the comparison with the plan stays independent.
- **Three analyses on the Gold tables:** forecast against plan zones, flood exposure, and rail access as stations opened, from Parnell in 2017 to the City Rail Link in 2026.

## How far to trust it

- The forecast for 2030 and 2035 assumes the three-year chance stays the same.
- About 20% of the new urban cells fall below the limit again in 2023 to 2025, so the satellite labels still carry noise.
- The model prefers rural areas that are already partly built, which may be lifestyle blocks or greenhouses.

## How I worked with Claude

I set the questions, the study area, the label rule and the test periods, made the design decisions and ran the pipeline on real data. I built it with Claude as an AI coding assistant, which also taught me the methods step by step.

## What comes next

Running the same pipeline on Spark, Sedona and Trino, and a transfer test in another city.
