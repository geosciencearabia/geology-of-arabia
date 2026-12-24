# Review: Syria

Date: 2026-12-22. Status of all records: draft.

## What was checked

- Syria records added: basins_petroleum 31, lu_commodities 2, minerals 15, references 2, structures 5 (51 data rows citing REF036, REF037).
- Sources: REF036 Brew and others 1997, The Leading Edge (Cornell eCommons copy); REF037 Minerals Yearbook 2020-21 Syria (Taib 2025). Each was read, read back against every value, and read again in the review for the values the second read did not cover.
- Links between tables: all IDs resolve.
- Duplicates: none.
- Ages against lu_ics_timescale: every age as stated maps to its ics_period; Precambrian, Infracambrian and 'not known' ages carry no ics_period.
- Coordinates: no Syria source read gives latitude/longitude, so no points were added.
- Required text cells: none blank.

## Result

First review run: 0 problems. The read-back of both sources found 3 sets of records to correct. All 3 fixes below were applied and the review re-run: 0 problems.

## Fixes

| # | Table | Record | Action | Fix and source |
|---|---|---|---|---|
| 1 | structures | STR028;STR029;STR030;STR031 | fixed | notes now give the source's wording: deformation within Syria is divided into four zones, not 'four main tectonic zones' (REF036, Fig. 2) |
| 2 | structures | STR032 | fixed | location corrected: the Rutbah uplift sentence has no figure citation; Fig. 16 is the basement depth map cited in the sentence before (REF036) |
| 3 | minerals | MIN118;MIN119 | fixed | footnote 1 (production curtailed since 2014) is printed at the end of the asphalt location cell; noted on both sites as possibly applying to the whole row (REF037 Table 2, p. 64.5) |

## Still open

- No open Syria stratigraphy source could be read: the Cornell eCommons PDFs of Sawaf and others 1993 (Tectonophysics) and Brew and others 1999 (GeoArabia) failed to load, and the 2001 GeoArabia synthesis was not found online. No Syria units yet. Since then (2026-12-23) GeoArabia papers, the 2001 synthesis (REF110) among them, give 36 Syria strat_units.
- REF036 volume and page numbers are not printed in the copy read.
- Attala North Jafra and Khurbet East Maleh-Azraq oilfields may each be two fields; kept as printed.
- The Rutbah uplift is recorded under Syria only, where REF036 describes it.
- Syria fields are not linked to a petroleum system; no aquifers, ages, geohazards, geosites, coordinates or Arabic names; no PDFs or outlines (downloads blocked).

## Second pass, 2026-12-23: full-text audit and GeoArabia papers

- Records added from GeoArabia papers: basins_petroleum 3, correlation 13, geohazards 1, geosites 11, igneous_metamorphic 1, name_variants 8, petroleum_systems 2, regional_stratigraphy 31, regions 5, strat_units 36, structures 16 (127 rows).
- Sources: REF065 (W. Norman Kent, 1997); REF087 (Graham Brew, 1999); REF110 (Graham Brew, 2001); REF149 (Cécile Caron, 2007); REF150 (Kinga Hips, 2007); REF185 (Mikhail Mouty, 2010); REF205 (Steven A. Bowman, 2011); REF214 (Hussam Ghanem, 2012); REF238 (Hussam Ghanem, 2013); REF250 (Amer Ghabra, 2014). Each paper's text was read and each value read back against the cited page; a script then checked that every record's name occurs on the pages it cites, and each flag was checked by hand.
- The first-pass gaps on Syria units, ages and petroleum systems are now partly filled: the 2001 GeoArabia synthesis by Brew et al. (REF110) and the Triassic subdivision by Mouty and Gout (REF185) are used.
- Coastal Range, northwest Syria: Aptian to Lower Turonian formations for the north and south ranges (Bab Janneh, Ain Elbeida, Blaatah, Slenfeh, Bab Abdallah, Hannafiyah, Aramo) with their ages and order from REF238.
- Third pass (all cited papers): the Kurrachine Dolomite and Kurrachine Anhydrite (REF150) and the Late Cretaceous east-west faults of the Sinjar - Abd el Aziz area (REF087).
- Recheck of first-pass papers: the Dolaa 1 reference well (REF185) eight Coastal Range sections (REF238) and the Admir and Zbeideh sections (REF214); four of them have printed coordinates that are not valid and are left blank.
- Review re-run on the whole database: links, duplicates, ages against lu_ics_timescale, blank text cells, record control: 0 problems.
- Coordinates: none added unless the source prints them.

### Fixes

No fixes were needed after the read-back.

### Still open

- Fields are not linked to the two petroleum systems: the papers do not name the fields each system charges.
- No coordinates: the papers give locations by description or figure only.

## Re-review, 2026-12-23
- GeoArabia-sourced Syria rows: names and numbers checked against the papers. No number flags. The name flags are only wording.
- SU162: REF110 spells it Makada in the text and Markada in fig. 9. The porosity and seal statement is confirmed on p. 607.
- Fixed: the REF110 text puts each page number at the foot of its page, so fig. 9 is on p. 585, not p. 584. Two rows were corrected (SU162 and the generalized lithostratigraphy region).
- REF037 (Minerals Yearbook 2020-21): the 31 fields and 15 mine and quarry records match Table 2 (p. 64.5-64.6). Ash Shaer is listed under both oil and gas.
- Review re-run: clean.

## Status after the row-by-row source reading, 2026-12-24

Every Syria row (182 rows citing 13 sources) was read again, one by one, against the page, table or figure it cites. Each fix is a row of change_log.csv.

Current records for this country (these counts replace any earlier "No ..." line above):

| Table | Records |
|---|---|
| basins_petroleum | 34 |
| biozones | 26 |
| geochemistry | 8 |
| geohazards | 1 |
| geosites | 11 |
| igneous_metamorphic | 1 |
| minerals | 16 |
| petroleum_systems | 2 |
| regions | 5 |
| reservoir_properties | 8 |
| sequence_stratigraphy | 12 |
| strat_units | 36 |
| structures | 22 |
| rows with coordinates | 7 |

Fixes in this reading that touch this country (10):

| Change | Table | Record | Action | Fix and source |
|---|---|---|---|---|
| CL523 | strat_units | SU162 | fixed | fig. 9 is on p. 585, not 584 (REF110 page numbers at page foot) |
| CL524 | regions | REG013 | fixed | fig. 9 is on p. 585, not 584 (REF110 page numbers at page foot) |
| CL527 | minerals | MIN133 | fixed | country codes JOR;SAU;IRQ;SYR from REF228 p. 73-78 |
| CL528 | structures | STR073;STR101;STR125;STR126 | fixed | country stated in the paper (REF170 p. 119; REF091 p. 467-468; REF228 p. 81, 78) |
| CL547 | reservoir_properties | RP0034;RP0035 | fixed | page p. 607, not p. 573 (REF110); RP0035 linked to SU162 Markada sandstones, stale note removed |
| CL559 | strat_units | SU153;SU154;SU155 | fixed | age: REF185 gives member ages on p. 100 (A Anisian, B Ladinian, C Ladinian) and on p. 112 (A-B Late Anisian - Early Ladinian, C Late Ladinian); both kept |
| CL564 | biozones | BZ0042;BZ0046;BZ0048;BZ0049;BZ0050 | fixed | age: REF214 p. 159-168 states an age for each of these zones (Late Albian, latest Aptian, Late Albian, early Cenomanian, Middle to Upper Cenomanian); the rows had not known |
| CL566 | biozones | BZ0059;BZ0060;BZ0063 | fixed | REF238: second age statement in the zone descriptions (p. 111, 115) added to notes; p. 128 conclusions age kept |
| CL567 | sequence_stratigraphy | SEQ0594;SEQ0595 | fixed | REF238 p. 118: AlCR1 lower boundary and AlCR2 are Early Albian |
| CL592 | structures | STR028;STR030;STR032 | fixed | REF036 (web fetch): cited locations corrected (Anti-Lebanon on Fig. 3; rifting in the Fig. 6 caption; Rutbah statement in the Fig. 16 discussion) |
