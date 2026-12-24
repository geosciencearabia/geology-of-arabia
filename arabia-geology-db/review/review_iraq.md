# Review: Iraq

Date: 2026-12-22. Status of all records: draft.

## What was checked

- Iraq records added: basins_petroleum 18, lu_commodities 1, minerals 3, references 2, regional_stratigraphy 6, regions 1, strat_units 6, structures 4 (38 data rows citing REF034, REF035).
- Sources: REF034 PP 560-G (Al Naqib 1967); REF035 Minerals Yearbook 2020-21 Iraq (Szczesniak 2024). Each was read, read back against every value, and read again in the review for the values the second read did not cover.
- Links between tables: all IDs resolve.
- Duplicates: none.
- Ages against lu_ics_timescale: every age as stated maps to its ics_period; Precambrian, Infracambrian and 'not known' ages carry no ics_period.
- Coordinates: no Iraq source read gives latitude/longitude, so no points were added.
- Required text cells: none blank.

## Result

First review run: 0 problems. The read-back of both sources found 4 records to correct. All 4 fixes below were applied and the review re-run: 0 problems.

## Fixes

| # | Table | Record | Action | Fix and source |
|---|---|---|---|---|
| 1 | strat_units | SU133 | fixed | page set to p. G18-G19: thickness on G18, age on G19 (REF034) |
| 2 | strat_units | SU135 | fixed | note adds the earlier Aquitanian dating and the erosional unconformity over the Mauddud and Nahr Umr (REF034 p. G21) |
| 3 | structures | STR026 | fixed | moved from basins_petroleum to structures: REF034 p. G1 describes an outcrop depression, not a sedimentary basin; description now as printed (oldest rocks, Lower Triassic?) |
| 4 | basins_petroleum | FLD125 | fixed | note adds that oil was struck in October 1927 (REF034 p. G1-G2) |

## Still open

- The PP 560-G text read online ends at p. G21 (Rutbah Sandstone Formation); the units from Ahmadi to Hammar, and the Bakhtiari Group, are not yet added.
- Ratawi and Mauddud Formations are recorded for both Kuwait and Iraq; no source read states the correlation, so none was made.
- Iraq fields are not linked to a petroleum system: no source read assigns them.
- No Iraq aquifers, ages, geohazards, geosites, coordinates or Arabic names; no PDFs or outlines (downloads blocked).

## Second pass, 2026-12-23: full-text audit and GeoArabia papers

- Records added from GeoArabia papers: basins_petroleum 10, correlation 5, geochronology 1, igneous_metamorphic 2, name_variants 1, petroleum_systems 4, regional_stratigraphy 22, regions 4, strat_units 33, structures 10 (92 rows).
- Sources: REF062 (Louis Christian, 1997); REF071 (Adnan A.M. Aqrawi, 1998); REF125 (H.V. Dunnington, 2005); REF152 (Sabah Noori Saleem Haddad, 2007); REF162 (Nabil Y. Al-Banna, 2008); REF164 (Ali Ismail Al-Juboury, 2008); REF182 (Thamer K. Al-Ameri, 2009); REF184 (Nabil Yousif Al-Banna, 2010); REF193 (Nabil Y. Al-Banna, 2010); REF194 (Basim Al-Qayim, 2010); REF220 (Basim Al-Qayim, 2012); REF225 (Thamer A. Mahdi, 2013); REF226 (Qusay Abeed, 2013); REF244 (Rawand B.N. Jaff, 2014); REF261 (Mjahid M. Zebari, 2015); REF267 (David S. Mackertich, 2015). Each paper's text was read and each value read back against the cited page; a script then checked that every record's name occurs on the pages it cites, and each flag was checked by hand.
- New Iraq units from GeoArabia: mid-Turonian to early Campanian formations of North Iraq in eastern and western sectors with their correlations (REF152), the Shiranish Formation at Jabal Sinjar and the Paleocene-Eocene units over it (REF184), the Middle Miocene Fatha Formation (previously Lower Fars, REF164), the Oligocene of the Sinjar Basin (REF193), and the Zagros Suture Zone thrust-sheet units, boundaries and ophiolites of the Kurdistan Region (REF220).
- Third pass (all cited papers): the Paleozoic formations of the Thrust Zone and Rutbah-Ga'ara Uplift and the Western Desert petroleum system with the Akkas field (REF071), the Ibrahim Formation age (REF162), the Mishrif, Yamama and Upper Qamchuqa formations with their petroleum systems and the Ratawi and Khabbaz fields (REF225, REF182, REF226, REF194, REF125), Shiranish biozone ages (REF244), seven Kurdistan anticlines (REF261) and six Kurdistan fields (REF267).
- Fields added from the table of super-giant Middle East oil fields (REF062), with primary reservoir and rounded recoverable oil: East Baghdad.
- Review re-run on the whole database: links, duplicates, ages against lu_ics_timescale, blank text cells, record control: 0 problems.
- Coordinates: none added unless the source prints them.

### Fixes

No fixes were needed after the read-back.

### Still open

- The Baba Formation is named but not added: no age is given for it in the papers read. The Ibrahim Formation is now added from REF162.
- The Iraq record from PP 560-G still stops at p. G21.

## Re-review, 2026-12-23
- GeoArabia-sourced Iraq rows: names and numbers checked against the papers. No number flags. The name flags are only wording.
- REF035 (Minerals Yearbook 2020-21): the 18 fields and the Akashat, Qaiyarah and Samawah-Jazira records match Table 2 (p. 53.7-53.8) in name and governorate.
- No changes needed. Review clean.

## Status after the row-by-row source reading, 2026-12-24

Every Iraq row (168 rows citing 21 sources) was read again, one by one, against the page, table or figure it cites. Each fix is a row of change_log.csv. Could not check: the web copy of PP 560-G (REF034) ends on p. G21, where the Rutbah Sandstone description begins.

Current records for this country (these counts replace any earlier "No ..." line above):

| Table | Records |
|---|---|
| basins_petroleum | 28 |
| biozones | 16 |
| geochemistry | 9 |
| geochronology | 1 |
| igneous_metamorphic | 2 |
| minerals | 4 |
| petroleum_systems | 4 |
| regions | 5 |
| reservoir_properties | 13 |
| sequence_stratigraphy | 32 |
| strat_units | 39 |
| structures | 15 |
| rows with coordinates | 0 |

Fixes in this reading that touch this country (10):

| Change | Table | Record | Action | Fix and source |
|---|---|---|---|---|
| CL527 | minerals | MIN133 | fixed | country codes JOR;SAU;IRQ;SYR from REF228 p. 73-78 |
| CL528 | structures | STR073;STR101;STR125;STR126 | fixed | country stated in the paper (REF170 p. 119; REF091 p. 467-468; REF228 p. 81, 78) |
| CL542 | strat_units | SU439 | fixed | note: may be part of the Pirispiki Red Beds, basalt flows up to 20 m (REF071 p. 237) |
| CL551 | strat_units | SU445 | fixed | age: REF162 p. 187-189 gives probably upper Oligocene (authors cited first) and Early Miocene (Al-Eisa 1992 and later); both kept, ics_period Paleogene;Neogene |
| CL552 | sequence_stratigraphy | SEQ0560;SEQ0561;SEQ0562 | fixed | notes: REF164 p. 167 gives these Ma ages as revised by Simmons et al. (2007); Ng40 is in the Injana Formation here |
| CL557 | sequence_stratigraphy | SEQ0570;SEQ0571 | fixed | age: REF184 p. 40, 43 date Sequence 5 at ca. 75.6-74.4 Ma and Sequence 6 from older than 74.4 to ca. 69.8 Ma across the Campanian-Maastrichtian boundary |
| CL558 | geochemistry | GCH0021 | fixed | note: REF182 p. 101 gives up to 7 wt% TOC for the Sulaiy, beside up to 8 wt% in the abstract; both kept |
| CL561 | biozones | BZ0033;BZ0034;BZ0035;BZ0036;BZ0037;BZ0038;BZ0039 | fixed | age: REF193 p. 23-35 gives each zone a stage (P19 Early Rupelian to BZ3 Chattian); the rows had only Oligocene |
| CL562 | sequence_stratigraphy | SEQ0574 | fixed | name: REF193 p. 37 calls them Butmah Sequences 2 and 3 |
| CL591 | strat_units | SU133;SU134 | fixed | REF034 (web fetch): Nahr Umr sandstone description applies to central Iraq wells, not the type section; Mauddud thin shales and reference well added |
