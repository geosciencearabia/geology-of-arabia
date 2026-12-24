# Review: Kuwait

Date: 2026-12-22. Status of all records: draft.

## What was checked

- Kuwait records added: basins_petroleum 21, correlation 2, groundwater 2, minerals 1, name_variants 2, references 2, regional_stratigraphy 12, regions 1, strat_units 13, structures 6 (60 data rows citing REF030, REF031).
- Sources: REF030 PP 560-F (Milton 1967); REF031 Minerals Yearbook 2020-21 Kuwait (Szczesniak 2024). Each was read, read back against every value, and read again in the review for the values the second read did not cover.
- Links between tables: all IDs resolve.
- Duplicates: none.
- Ages against lu_ics_timescale: every age as stated maps to its ics_period; Precambrian, Infracambrian and 'not known' ages carry no ics_period.
- Coordinates: no Kuwait source read gives latitude/longitude, so no points were added.
- Required text cells: none blank.

## Result

First review run: 2 age flags (Kuwait Group, Dibdibba Formation) caused by Pleistocene missing from the check's word list. The review re-read found 3 records whose notes said more than the source. All 5 fixes below were applied and the review re-run: 0 problems.

## Fixes

| # | Table | Record | Action | Fix and source |
|---|---|---|---|---|
| 1 | review check | strat_units | fixed | age check word list: Pleistocene and Holocene now map to Quaternary; SU093 Kuwait Group and SU094 Dibdibba Formation (REF030 p. F5-F6) were flagged only because these words were missing |
| 2 | review check | strat_units | fixed | duplicate-name check now also uses country, so Recent deposits (Bahrain, Kuwait) and Hith Anhydrite (Saudi Arabia, Kuwait) are separate country records; the Kuwait Hith Anhydrite is linked to SU015 in correlation (REF030 p. F6) |
| 3 | strat_units | SU089 | fixed | note added: the REF030 p. F2 correlation with the lower producing formation of Bahrain is said of middle Cretaceous sandstones in Bahra 1, not of the Burgan by name, so no correlation row was made |
| 4 | basins_petroleum | FLD089 | fixed | note says Burgan 1 found oil in 1938; REF030 p. F2 does not call this the field's discovery |
| 5 | strat_units | SU086;SU087;SU090 | fixed | notes say these are named in well results on p. F2 but not defined (REF030) |

## Still open

- Khafji, South Fuwaris, South Umm Gudair and Wafra fields are in the Partitioned Neutral Zone; country_code left not known.
- Kuwait fields are not linked to a petroleum system: no source read assigns them.
- Ratawi, Mauddud and Wara Formations have no age in the source read.
- No Kuwait igneous records, ages, geohazards, geosites, coordinates or Arabic names; no PDFs or outlines.

## Second pass, 2026-12-23: full-text audit and GeoArabia papers

- Records added from GeoArabia papers: basins_petroleum 2, geochronology 3, name_variants 3, petroleum_systems 1, regional_stratigraphy 17, regions 5, strat_units 14, structures 2 (47 rows).
- Sources: REF046 (George J. Carman, 1996); REF058 (Samir Yousif, 1997); REF059 (Fowzia H.A. Abdullah, 1997); REF080 (Abdul Aziz Al-Fares, 1998); REF101 (Hamad Al-Ajmi, 2001); REF105 (Ahmad J. Al-Eidan, 2001); REF130 (Fowzia H. Abdullah, 2005); REF165 (Saifullah Khan Tanoli, 2008); REF187 (Nigel Cross, 2010). Each paper's text was read and each value read back against the cited page; a script then checked that every record's name occurs on the pages it cites, and each flag was checked by hand.
- New Kuwait units: the Jurassic subsurface succession (Marrat, Dhruma, Sargelu, Najmah, Gotnia) and the Gotnia Basin, from REF058.
- Offshore Lower to Middle Cretaceous order (Makhul, Minagish, Ratawi with two members, Zubair, Shu'aiba, Burgan) and nannofossil ages for the Zubair and Burgan from REF080; the Ahmadi Ridge and Burgan Graben from REF046.
- Third pass (all cited papers): the Unayzah, Basal Khuff Clastics and Khuff core of a northern Kuwait deep well (REF165), the Upper Burgan Member and Mauddud reservoirs of the Raudhatain and Sabiriyah fields (REF105, REF187, REF130), a thermal model of the Cretaceous source rocks with two fields (REF059), and name variants for the Minagish field and Minagish Oolite (REF101).
- Review re-run on the whole database: links, duplicates, ages against lu_ics_timescale, blank text cells, record control: 0 problems.
- Coordinates: none added unless the source prints them.

### Fixes

No fixes were needed after the read-back.

### Still open

- The Hith Anhydrite (SU085) is not placed in the new Jurassic order: the paper read does not state its position against the Gotnia.
- Neutral Zone fields still have no country (first pass).
- Ahmadi Ridge (REF046) and the Ahmadi structure (STR017) may be one feature; not merged.
- Makhul and Minagish ages are not stated in REF080.

## Re-review, 2026-12-23
- GeoArabia-sourced Kuwait rows: names and numbers checked against the papers. One number flag, STR071, is a record ID in its note, not a value. The name flags are only wording.
- REF031 (Minerals Yearbook 2020-21): the 19 fields and the Shuaiba salt pan match Table 2 (p. 56.5-56.6). This includes South Rumaila, which the table places in northern Kuwait, and the four Partitioned Neutral Zone fields, which stay without a country.
- No changes needed. Review clean.

## Status after the row-by-row source reading, 2026-12-24

Every Kuwait row (90 rows citing 16 sources) was read again, one by one, against the page, table or figure it cites. Each fix is a row of change_log.csv.

Current records for this country (these counts replace any earlier "No ..." line above):

| Table | Records |
|---|---|
| basins_petroleum | 19 |
| biozones | 2 |
| geochemistry | 6 |
| geochronology | 3 |
| groundwater | 2 |
| minerals | 1 |
| petroleum_systems | 1 |
| regions | 6 |
| reservoir_properties | 11 |
| sequence_stratigraphy | 3 |
| strat_units | 27 |
| structures | 9 |
| rows with coordinates | 0 |

Fixes in this reading that touch this country (3):

| Change | Table | Record | Action | Fix and source |
|---|---|---|---|---|
| CL537 | basins_petroleum | FLD178;FLD179 | fixed | notes: commodity not stated in the text (stale abstract wording) (REF059) |
| CL588 | strat_units | SU085 | fixed | REF030 (web fetch) p. F6: top of the Jurassic not accurately determined |
| CL589 | structures | STR016 | fixed | REF030: the dip-reversal statement is on p. F4 |
