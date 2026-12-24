# Review: Qatar

Date: 2026-12-22. Status of all records: draft.

## What was checked

- Qatar records added: basins_petroleum 10, lu_commodities 1, minerals 4, name_variants 1, references 2 (15 data rows citing REF026, REF027).
- Sources: REF026 Minerals Yearbook 2020-21 Qatar (Szczesniak 2024); REF027 USGS Qatar assessment results summary (no date, series or authors printed). Dukhan's link to TPS 202102 uses REF012 p. 23. Each was read, read back against every value, and read again in the review for the values the second read did not cover.
- Links between tables: all IDs resolve.
- Duplicates: none.
- Ages against lu_ics_timescale: every age as stated maps to its ics_period; Precambrian, Infracambrian and 'not known' ages carry no ics_period.
- Coordinates: no Qatar source read gives latitude/longitude, so no points were added.
- Required text cells: none blank.

## Result

First review run: 0 problems. The review re-read of Table 2 confirmed every Qatar value. The one fix links the new Dukhan Field record to TPS 202102, which closes the Dukhan gap left open in the Saudi review. All 1 fixes below were applied and the review re-run: 0 problems.

## Fixes

| # | Table | Record | Action | Fix and source |
|---|---|---|---|---|
| 1 | petroleum_systems | PS002 | fixed | charged_field_ids: Dukhan Field (FLD078) linked; REF012 p. 23 names Dukhan among the fields of TPS 202102. Note about the missing Dukhan record removed. |

## Still open

- No open stratigraphy source for Qatar was found, so no Qatar strat_units, structures or igneous records yet. Since then (2026-12-23) GeoArabia papers give 13 Qatar strat_units.
- REF027 lists Qatar's resources under TPS 201902 and 201903 (Rub Al Khali Basin) and 202101 and 202102 (Greater Ghawar Uplift); these systems are already in petroleum_systems (PS009, PS010, PS001, PS002) with one country_code each, so they were not duplicated.
- Qatar Arch province (BAS022) country not set: no source read states it.
- No Qatar geohazards, groundwater, geosites, ages, coordinates or Arabic names yet; no PDFs or outlines.

## Second pass, 2026-12-23: full-text audit and GeoArabia papers

- Records added from GeoArabia papers: correlation 3, geochronology 2, geosites 1, name_variants 1, petroleum_systems 1, regional_stratigraphy 6, regions 2, strat_units 13 (29 rows).
- Sources: REF097 (Mohamed I.A. Ibrahim, 2000); REF111 (Hamad Al-Saad, 2002); REF119 (Mohamed I.A. Ibrahim, 2002); REF148 (Madeleine J. Raven, 2007); REF155 (Harald G. Dill, 2007). Each paper's text was read and each value read back against the cited page; a script then checked that every record's name occurs on the pages it cites, and each flag was checked by hand.
- The first-pass gap on Qatar stratigraphy is partly filled: Jurassic (Izhara, Araej with three members, Hanifa), middle Cretaceous Wasia Group (Nahr Umr, Mauddud, Ahmadi in well DK-B), Shu'aiba and Miocene Dam Formation with two members.
- The Dam Formation has two ages from two papers: Burdigalian from foraminifera (REF111) and late Aquitanian to early Burdigalian from strontium isotopes (REF155); both are kept.
- Review re-run on the whole database: links, duplicates, ages against lu_ics_timescale, blank text cells, record control: 0 problems.
- Coordinates: none added unless the source prints them.

### Fixes

No fixes were needed after the read-back.

### Still open

- Arab Formation, Arab-D member and Cretaceous units other than the Wasia Group and Shu'aiba are not yet added for Qatar.
- No coordinates: the papers give well names and section maps only.

## Re-review, 2026-12-23
- GeoArabia-sourced Qatar rows: names and numbers checked against the papers. No number flags. The name flags are only wording.
- REF026 (Minerals Yearbook 2020-21): the 10 fields and 4 quarry and mine records match Table 2 in names, companies and onshore or offshore. The online copy did not settle whether the crude petroleum rows are on p. 62.6 or p. 62.7, so the recorded page is kept.
- No changes needed. Review clean.

## Status after the row-by-row source reading, 2026-12-24

Every Qatar row (58 rows citing 8 sources) was read again, one by one, against the page, table or figure it cites. Each fix is a row of change_log.csv.

Current records for this country (these counts replace any earlier "No ..." line above):

| Table | Records |
|---|---|
| basins_petroleum | 10 |
| biozones | 8 |
| geochemistry | 11 |
| geochronology | 2 |
| geosites | 1 |
| minerals | 4 |
| petroleum_systems | 1 |
| regions | 2 |
| sequence_stratigraphy | 6 |
| strat_units | 13 |
| rows with coordinates | 0 |

Fixes in this reading that touch this country (1):

| Change | Table | Record | Action | Fix and source |
|---|---|---|---|---|
| CL550 | strat_units | SU187 | fixed | age page: REF148 p. 38 states the studied material is late Early Aptian; p. 37 only gives a presumed marine signal |
