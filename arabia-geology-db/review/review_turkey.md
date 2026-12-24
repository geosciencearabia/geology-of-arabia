# Review: Turkey

Date: 2026-12-22. Status of all records: draft.

## What was checked

- Turkey records added: basins_petroleum 1, references 1, regional_stratigraphy 6, regions 1, strat_units 7, structures 2 (17 data rows citing REF040).
- Sources: REF040 Mülayim and others 2016, Turkish Journal of Earth Sciences; REF038 USGS Fact Sheet 2024-3048 for the petroleum system link. Each was read, read back against every value, and read again in the review for the values the second read did not cover.
- Links between tables: all IDs resolve.
- Duplicates: none.
- Ages against lu_ics_timescale: every age as stated maps to its ics_period; Precambrian, Infracambrian and 'not known' ages carry no ics_period.
- Coordinates: no Turkey source read gives latitude/longitude, so no points were added.
- Required text cells: none blank.

## Result

First review run: 0 problems. The read-back of REF040 found 3 records to correct, and the Iran petroleum system was linked to the new Turkish units. All 4 fixes below were applied and the review re-run: 0 problems.

## Fixes

| # | Table | Record | Action | Fix and source |
|---|---|---|---|---|
| 1 | structures | STR033 | fixed | page corrected from p. 48 to p. 47 for 'a part of the Zagros fold thrust' (REF040) |
| 2 | strat_units | SU147 | fixed | page of the contacts with the Derdere, Karaboğaz and Sayındere corrected from p. 50 to p. 49; members stay on p. 50 (REF040) |
| 3 | strat_units | SU144;SU147 | fixed | lithology limestone removed: REF040 p. 46 and 49 say carbonate, not limestone |
| 4 | petroleum_systems | PS011 | fixed | Derdere and Karabogaz Formations, possible sources in the South Turkey AU (REF038), linked as source units SU146 and SU148; Karabogaz added as a name variant of Karaboğaz |

## Still open

- Only the Çemberlitaş oil field area (Adıyaman) is covered; REF040 describes Southeast Anatolia as the northernmost part of the Arabian Platform but gives no wider stratigraphy.
- The USGS Minerals Yearbook 2020-21 Turkey chapter did not load, and the 2016 chapter does not say which sites are on the Arabian Plate, so no Turkish mines or other fields were added.
- Mardin Group and Sabunsuyu Formation have no age in the source; Karababa members A, B and C are in its note, not separate records.
- No Turkish igneous rocks, aquifers, ages, geohazards, geosites, coordinates or Arabic names; no PDFs or outlines (downloads blocked).

## Second pass, 2026-12-23: full-text audit and GeoArabia papers

- Records added from GeoArabia papers: correlation 9, igneous_metamorphic 1, regional_stratigraphy 7, regions 1, strat_units 8, structures 1 (27 rows).
- Sources: REF108 (Geert Konert, 2001); REF109 (Martin A. Ziegler, 2001). Each paper's text was read and each value read back against the cited page; a script then checked that every record's name occurs on the pages it cites, and each flag was checked by hand.
- The first-pass gap (Turkey only from the Çemberlitaş field) is partly filled: Paleozoic formations of southeast Turkey from REF108 (Koruk, Sosink, Bedinan, Dadas, Hazro, Kayayolu, Kas) with their plate-wide equivalents, the Cudi Group, the Kastel Trench and the Kocali Complex from REF109.
- Review re-run on the whole database: links, duplicates, ages against lu_ics_timescale, blank text cells, record control: 0 problems.
- Coordinates: none added unless the source prints them.

### Fixes

No fixes were needed after the read-back.

### Still open

- Ages of several Turkish units come from the time section in which the source names them; those records have medium confidence.
- The Karababa Formation (SU147) has other ages in REF109 (Turonian, or Coniacian to early Campanian); the existing record from REF040 is left as it is.

## Re-review, 2026-12-23
- GeoArabia-sourced rows: names and numbers checked against the papers. No number flags. The name flags are only wording, or come from REF227's text, which has no page breaks.
- Other sources: REF038 unit ages, roles and the absence of a stated country match the fact sheet (Iran); REF040 and REF041 rows were left as read on Dec 22.
- No changes needed. Review clean.

## Status after the row-by-row source reading, 2026-12-24

Every Turkey row (22 rows citing 3 sources) was read again, one by one, against the page, table or figure it cites. Each fix is a row of change_log.csv.

Current records for this country (these counts replace any earlier "No ..." line above):

| Table | Records |
|---|---|
| basins_petroleum | 1 |
| igneous_metamorphic | 1 |
| regions | 2 |
| strat_units | 15 |
| structures | 3 |
| rows with coordinates | 0 |

Fixes in this reading that touch this country (2):

| Change | Table | Record | Action | Fix and source |
|---|---|---|---|---|
| CL574 | strat_units | SU144 | fixed | REF040: group age stated on p. 46 (Cretaceous) and p. 49 (Aptian and Campanian); read through web fetch |
| CL575 | structures | STR033 | fixed | REF040: Arabian Platform statement is on p. 47 |
