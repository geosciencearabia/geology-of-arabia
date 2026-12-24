# Review: Bahrain

Date: 2026-12-22. Status of all records: draft.

## What was checked

- Bahrain records added: basins_petroleum 1, correlation 7, groundwater 3, name_variants 1, references 2, regional_stratigraphy 5, regions 1, strat_units 6, structures 1 (25 data rows citing REF028, REF029).
- Sources: REF028 PP 560-E (Willis 1967); REF029 Minerals Yearbook 2020-21 Bahrain (Szczesniak 2024). Each was read, read back against every value, and read again in the review for the values the second read did not cover.
- Links between tables: all IDs resolve.
- Duplicates: none.
- Ages against lu_ics_timescale: every age as stated maps to its ics_period; Precambrian, Infracambrian and 'not known' ages carry no ics_period.
- Coordinates: no Bahrain source read gives latitude/longitude, so no points were added.
- Required text cells: none blank.

## Result

First review run: 1 duplicate name, because Abu Sa'afah oilfield now has two recorded spellings; the check was corrected. The review re-read confirmed every Bahrain value. All 1 fixes below were applied and the review re-run: 0 problems.

## Fixes

| # | Table | Record | Action | Fix and source |
|---|---|---|---|---|
| 1 | review check | name_variants | fixed | duplicate-name check now uses preferred and variant name, since Abu Sa'afah oilfield (FLD002) has two spellings: Abu Sa'fah (REF012) and Abu Saafa (REF029) |

## Still open

- The Abu Saafa field in REF029 is the Abu Sa'afah oilfield already in the table (FLD002, Saudi Arabia); it was added as a name variant, not a new field. Its production is pumped from Saudi Arabia to Bahrain (REF029 footnote 1).
- Bahrain field (Awali) is not linked to a petroleum system: no source read assigns it to one.
- Limestone quarries are mentioned in REF029 text without locations, so none were added.
- No Bahrain igneous records, ages, geohazards, geosites, coordinates or Arabic names; no PDFs or outlines.

## Second pass, 2026-12-23: full-text audit and other full-text sources

- No GeoArabia paper in the folder is about Bahrain, so a search was made for other full-text sources.
- Records added from REF268 (Amer, Skyttä, Ojala and Heilimo 2023, Rus Formation of Bahrain; open repository copy of the accepted manuscript, CC BY-NC-ND): geosites 1, references 1, regional_stratigraphy 3, regions 1, strat_units 3 (9 rows).
- The PDF could not be downloaded here, so its text was read through a page fetch and every value was checked against a short verbatim excerpt with its page. Pages cited are those of the accepted manuscript.
- Geosite: the Horse Racing Club outcrop, with the coordinates the paper prints, converted to decimal degrees and checked inside a rough Bahrain box.
- Review re-run on the whole database: links, duplicates, ages against lu_ics_timescale, blank text cells, record control: 0 problems.

### Fixes

No fixes were needed after the read-back.

### Still open

- The Willis (1967) units (REF028) and the new Rus Formation records are not linked: REF028 uses descriptive names only.
- The PDF of REF268 is not in references/ (download blocked).

## Re-review, 2026-12-23
- Names and numbers checked against the cited papers where a text is held: no flags.
- No changes needed. Review clean.

## Status after the row-by-row source reading, 2026-12-24

Every Bahrain row (19 rows citing 5 sources) was read again, one by one, against the page, table or figure it cites. Each fix is a row of change_log.csv.

Current records for this country (these counts replace any earlier "No ..." line above):

| Table | Records |
|---|---|
| basins_petroleum | 1 |
| geosites | 1 |
| groundwater | 3 |
| regions | 2 |
| sequence_stratigraphy | 1 |
| strat_units | 9 |
| structures | 2 |
| rows with coordinates | 1 |

Fixes in this reading that touch this country (3):

| Change | Table | Record | Action | Fix and source |
|---|---|---|---|---|
| CL576 | strat_units | SU336 | fixed | REF268 (web fetch): the abstract says the formation, not its age, is poorly constrained; thickness cited after Zubari 1999 |
| CL586 | strat_units | SU077 | fixed | REF028 (web fetch): the source says the upper part is sometimes referred to as the Alveolina zone |
| CL587 | basins_petroleum | FLD088 | fixed | REF029 (web fetch): text (2020) and Table 2 (2021) operators are for different years, not an inconsistency; page added |
