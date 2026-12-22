# Review: Iran (Arabian Plate part)

Date: 2026-12-22. Status of all records: draft.

## What was checked

- Iran (Arabian Plate part) records added: petroleum_systems 1, references 1, strat_units 8 (9 data rows citing REF038).
- Sources: REF038 USGS Fact Sheet 2024-3048 (Zagros Fold Belt Assessment Team 2025). OFR 97-470-G (Pollastro and others 1997) was also read but gives no record. Each was read, read back against every value, and read again in the review for the values the second read did not cover.
- Links between tables: all IDs resolve.
- Duplicates: none.
- Ages against lu_ics_timescale: every age as stated maps to its ics_period; Precambrian, Infracambrian and 'not known' ages carry no ics_period.
- Coordinates: no Iran (Arabian Plate part) source read gives latitude/longitude, so no points were added.
- Required text cells: none blank.

## Result

First review run: 0 problems. The read-back of the source found 2 records whose reservoir, seal or trap wording was wider than the source, and one reference that no record used. All 3 fixes below were applied and the review re-run: 0 problems.

## Fixes

| # | Table | Record | Action | Fix and source |
|---|---|---|---|---|
| 1 | petroleum_systems | PS011 | fixed | reservoir and seal now say that the Asmari reservoirs and Gachsaran seal are stated for the Zagros Central Fold Belt AU only; trap adds the Late Cretaceous Neo-Tethys closure and limits Hormuz salt structures to the Fars AU (REF038, Zagros Central and Fars AU models) |
| 2 | strat_units | SU143 | fixed | note limits the seal role to the Zagros Central Fold Belt AU (REF038) |
| 3 | references | REF039 | removed | OFR 97-470-G read but no record cites it: it names no fields in text and does not assign fields to provinces |

## Still open

- REF038 covers the Zagros Fold Belt of Iran, Iraq, Syria and Turkey and does not say which country each formation is in, so the 8 Zagros formations carry country_code not known; the petroleum system is recorded under Iran.
- No open source read names Iranian oil or gas fields by province, so no Iran fields were added.
- No Iran structures, igneous rocks, minerals, aquifers, ages, geohazards, geosites, coordinates or Arabic names; no PDFs or outlines (downloads blocked).
