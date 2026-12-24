# Review: United Arab Emirates

Date: 2026-12-22. Status of all records: draft.

## What was checked

- United Arab Emirates records added: basins_petroleum 23, lu_commodities 2, minerals 6, name_variants 1, petroleum_systems 3, references 5 (33 data rows citing REF021, REF022, REF023, REF024, REF025).
- Sources: REF021 Minerals Yearbook 2020-21 UAE (Szczesniak 2025); REF022-REF025 USGS assessment summary sheets (UAE allocated resources and TPS 201901, 201902, 201903; no date, series or authors printed). Each was read, read back against every value, and read again in the review for the values the second read did not cover.
- Links between tables: all IDs resolve.
- Duplicates: none.
- Ages against lu_ics_timescale: every age as stated maps to its ics_period; Precambrian, Infracambrian and 'not known' ages carry no ics_period.
- Coordinates: no United Arab Emirates source read gives latitude/longitude, so no points were added.
- Required text cells: none blank.

## Result

First review run: 0 problems. The review re-read found 5 minerals whose emirate had been taken from an operator or place name rather than from the table. All 5 fixes below were applied and the review re-run: 0 problems.

## Fixes

| # | Table | Record | Action | Fix and source |
|---|---|---|---|---|
| 1 | minerals | MIN067 | fixed | admin_region set to not known: REF021 Table 2 gives only the place, not the emirate; an emirate taken from an operator or place name was removed |
| 2 | minerals | MIN069 | fixed | admin_region set to not known: REF021 Table 2 gives only the place, not the emirate; an emirate taken from an operator or place name was removed |
| 3 | minerals | MIN070 | fixed | admin_region set to not known: REF021 Table 2 gives only the place, not the emirate; an emirate taken from an operator or place name was removed |
| 4 | minerals | MIN071 | fixed | admin_region set to not known: REF021 Table 2 gives only the place, not the emirate; an emirate taken from an operator or place name was removed |
| 5 | minerals | MIN072 | fixed | admin_region set to not known: REF021 Table 2 gives only the place, not the emirate; an emirate taken from an operator or place name was removed |

## Still open

- No open stratigraphy source for the UAE was found: the British Geological Survey UAE map reports (e.g. Sweihan and Remah sheet, 2012) are sold, not open, so no UAE strat_units, structures or igneous records yet. Since then (2026-12-23) GeoArabia papers give 23 strat_units and 8 structures for the UAE.
- The three petroleum systems carry only names, province and assessment units; the summary sheets give no source, reservoir, seal, trap or timing, and name no fields.
- Rub Al Khali Basin province (BAS019) spans several countries; country not set.
- No UAE geohazards, groundwater, geosites, terranes, ages, coordinates or Arabic names yet; no PDFs or outlines.

## Second pass, 2026-12-23: full-text audit and GeoArabia papers

- Records added from GeoArabia papers: basins_petroleum 7, correlation 1, geosites 5, name_variants 2, petroleum_systems 1, regional_stratigraphy 6, regions 2, strat_units 23, structures 8 (55 rows).
- Sources: REF042 (Mohammed S. Al Silwadi, 1996); REF057 (Ahmed A. Taher, 1997); REF061 (Sabah K. Aziz, 1997); REF062 (Louis Christian, 1997); REF069 (Anthony Kirkham, 1998); REF072 (Samir R. Azer, 1998); REF075 (M. Atef Noweir, 1998); REF093 (M. Atef Noweir, 2000); REF096 (M. Atef Noweir, 2000); REF112 (Ahmed S. Al-Suwaidi, 2002); REF116 (Graham Evans, 2002); REF141 (Abdulrahman S. Alsharhan, 2006); REF170 (Michael P. Searle, 2009); REF171 (Mohammed Y. Ali, 2009); REF175 (Dirk Knaust, 2009); REF178 (Florian Maurer, 2009); REF195 (Barrie R. Rickards, 2010); REF209 (Richard A. Fortey, 2011); REF215 (Sadoon Morad, 2012). Each paper's text was read and each value read back against the cited page; a script then checked that every record's name occurs on the pages it cites, and each flag was checked by hand.
- The first-pass gap on UAE stratigraphy is partly filled: Khuff and Bih formations (Permian-Triassic), Arab Formation with members A-C and the Hith Formation (offshore Abu Dhabi), Maastrichtian-Eocene units of the Faiyah Range, and the Ordovician Rann Formation with three members.
- Jabal Ar Raan has the only coordinates added: the source prints them in degrees, minutes and seconds; they were converted and checked against a rough UAE box.
- Al Ain - Buraimi region from REF170: Jabal Qatar, Jabal Malaqet and Jabal Mundasa folds (eastern Abu Dhabi). The same paper gives Jabal Sumeini folds and thrusts, Jabal Rawdah, the Wadi Hatta fault, the Juweiza Formation and the Muthaymimah Group; the paper does not say which country each lies in, so their country is not known and they are not counted above.
- Third pass (all cited papers): the Thamama Group with the Habshan, Nasr and Shu'aiba formations and its petroleum system (REF057, REF061), the Araej Formation offshore (REF112), the Huwayyah Anticline (REF096), the UAE foreland basin (REF171), the Al Dabb'iya aeolianite site (REF069), and the Kub Melange graptolite locality with its printed coordinates (REF195).
- Arab D member offshore Abu Dhabi (REF215); Upper Khuff carbonates, Middle Anhydrite and Lower Khuff in Abu Dhabi (REF175).
- Fields added from the table of super-giant Middle East oil fields (REF062), with primary reservoir and rounded recoverable oil: Umm Shaif (the USGS yearbook lists an Umm Sharif field; the sources do not say whether it is the same field).
- Recheck of first-pass papers: Khuff gas discoveries Hail, Hair Dalma, Bu Haseer and Sath Al Raaz Boot (REF141); the Bih Formation measured section east of Wadi Shahha with coordinates (REF178).
- Review re-run on the whole database: links, duplicates, ages against lu_ics_timescale, blank text cells, record control: 0 problems.
- Coordinates: none added unless the source prints them.

### Fixes

No fixes were needed after the read-back.

### Still open

- Jabal Hafit is described by two papers (REF093, REF170); both views are in the record. REF170 adds a third view (Late Miocene - Pliocene box fold); settled 2026-12-23: recorded as STR141 from REF170 p. 115, 128, 130.
- ~~Sabkha, Thamama and other UAE papers are cited but not yet used for records.~~ Settled 2026-12-23: 216 of the 224 cited papers now feed records; paper_status.md explains the other 8.

## Re-review, 2026-12-23
- GeoArabia-sourced UAE rows: names and numbers checked against the papers. No number flags. Three name flags are only wording.
- REF021 (Minerals Yearbook 2020-21): the 23 crude petroleum fields (emirate, onshore or offshore) and 6 quarry records match Table 2 (p. 66.10-66.12).
- No changes needed. Review clean.

## Status after the row-by-row source reading, 2026-12-24

Every United Arab Emirates row (161 rows citing 28 sources) was read again, one by one, against the page, table or figure it cites. Each fix is a row of change_log.csv.

Current records for this country (these counts replace any earlier "No ..." line above):

| Table | Records |
|---|---|
| basins_petroleum | 30 |
| biozones | 14 |
| fossils | 16 |
| geochemistry | 19 |
| geosites | 5 |
| minerals | 6 |
| petroleum_systems | 5 |
| regions | 2 |
| reservoir_properties | 12 |
| sequence_stratigraphy | 20 |
| strat_units | 23 |
| structures | 9 |
| rows with coordinates | 3 |

Fixes in this reading that touch this country (6):

| Change | Table | Record | Action | Fix and source |
|---|---|---|---|---|
| CL526 | petroleum_systems | PS028 | fixed | country codes from the 68 study locations, REF074 p. 339 |
| CL531 | structures | STR141 | added | Jabal Hafit fold as read in REF170 p. 115, 128, 130 |
| CL532 | strat_units | SU193 | fixed | ref_location p. 6 (p. 251 belonged to REF072); REF042 |
| CL533 | basins_petroleum | FLD162 | fixed | note: commodity not named, hydrocarbons in stacked Arab reservoirs, 40 by 37 km (REF042 p. 6) |
| CL538 | petroleum_systems | PS025 | fixed | fields note reworded: p. 65 names no fields (REF057) |
| CL539 | biozones | BZ0074;BZ0076;BZ0078 | fixed | age_as_stated filled from REF061 p. 198-199 (it had been left not known) |
