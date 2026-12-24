# Review: Lebanon

Date: 2026-12-22. Status of all records: draft.

## What was checked

- Lebanon records added: references 1, structures 7 (7 data rows citing REF041).
- Sources: REF041 Fedorik and others 2022, Scientific Reports (CC BY 4.0). The USGS Minerals Yearbook 2020-21 Lebanon chapter was also read. Each was read, read back against every value, and read again in the review for the values the second read did not cover.
- Links between tables: all IDs resolve.
- Duplicates: none.
- Ages against lu_ics_timescale: every age as stated maps to its ics_period; Precambrian, Infracambrian and 'not known' ages carry no ics_period.
- Coordinates: no Lebanon source read gives latitude/longitude, so no points were added.
- Required text cells: none blank.

## Result

First review run: 0 problems. The read-back of REF041 found 3 records to correct. All 3 fixes below were applied and the review re-run: 0 problems.

## Fixes

| # | Table | Record | Action | Fix and source |
|---|---|---|---|---|
| 1 | structures | STR039 | fixed | description now as printed: bounds the Anti-Lebanon range to the southwest and, as a back-thrust, forms Mount Hermon; the first read's link to the Serghaya fault was not found in the text (REF041) |
| 2 | structures | STR040 | fixed | description now as printed: filled with lacustrine and continental sediments, deepest in the central part; the first read's Early Miocene and Oligocene layers were not confirmed (REF041, Structural setting) |
| 3 | structures | STR035;STR036 | fixed | note states that REF041 puts the Arabian-Sinai plate boundary at their intersection but does not say which part of Lebanon is on the Arabian Plate |

## Still open

- REF041 places the Arabian-Sinai plate boundary at the Yammouneh fault and Mount Lebanon thrust but does not say which part of Lebanon is on the Arabian Plate; the 7 structures are recorded under Lebanon.
- The Minerals Yearbook lists 5 stone quarries (Mount Lebanon and Bekaa Governorates) but does not say which plate they lie on, so none were added; it reports no commercial gas in offshore Block 4 (Levant Basin).
- No Lebanon stratigraphic units, igneous rocks, aquifers (since 2026-12-23 there are 2 Lebanon strat_units and 1 igneous record from GeoArabia papers), ages, geohazards, geosites, coordinates or Arabic names; no PDFs or outlines (downloads blocked).

## Second pass, 2026-12-23: full-text audit and GeoArabia papers

- Records added from GeoArabia papers: igneous_metamorphic 1, strat_units 2 (3 rows).
- Sources: REF109 (Martin A. Ziegler, 2001). Each paper's text was read and each value read back against the cited page; a script then checked that every record's name occurs on the pages it cites, and each flag was checked by hand.
- Lebanon now has stratigraphy: the Jurassic Kesrouane Formation with its Chouane dolomite member, and the late Oxfordian to Barremian alkali-basalt magmatism, from REF109.
- Review re-run on the whole database: links, duplicates, ages against lu_ics_timescale, blank text cells, record control: 0 problems.
- Coordinates: none added unless the source prints them.

### Fixes

No fixes were needed after the read-back.

### Still open

- The Levantine Basin modelling paper (REF200) does not place its units in Lebanon specifically, so it is cited only.
- No Lebanese aquifers, geosites or coordinates in the papers read.

## Re-review, 2026-12-23
- GeoArabia-sourced rows: names and numbers checked against the papers. No number flags. The name flags are only wording, or come from REF227's text, which has no page breaks.
- Other sources: REF038 unit ages, roles and the absence of a stated country match the fact sheet (Iran); REF040 and REF041 rows were left as read on Dec 22.
- No changes needed. Review clean.

## Status after the row-by-row source reading, 2026-12-24

Every Lebanon row (10 rows citing 2 sources) was read again, one by one, against the page, table or figure it cites. Each fix is a row of change_log.csv.

Current records for this country (these counts replace any earlier "No ..." line above):

| Table | Records |
|---|---|
| igneous_metamorphic | 1 |
| strat_units | 2 |
| structures | 7 |
| rows with coordinates | 0 |

No fixes in this reading touch this country.
