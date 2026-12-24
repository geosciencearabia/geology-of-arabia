# Review: Oman

Date: 2026-12-22. Status of all records: draft.

## What was checked

- Oman records added: basins_petroleum 27, geochronology 2, igneous_metamorphic 1, lu_commodities 5, minerals 42, name_variants 2, petroleum_systems 3, references 3, regional_stratigraphy 12, regions 1, strat_units 19, structures 3 (112 data rows citing REF018, REF019, REF020).
- Sources: REF018 OFR 99-50-D (Pollastro 1999), REF019 Minerals Yearbook 2020-21 Oman (Szczesniak 2024), REF020 OFR 81-452 (Coleman and Bailey 1981). Each was read, read back against every value, and read again in the review for the values the second read did not cover.
- Links between tables: all IDs resolve.
- Duplicates: none.
- Ages against lu_ics_timescale: every age as stated maps to its ics_period; Precambrian, Infracambrian and 'not known' ages carry no ics_period.
- Coordinates: no Oman source read gives latitude/longitude, so no points were added.
- Required text cells: none blank.

## Result

First review run: 0 problems. The review re-read of the sources found 3 petroleum systems with seals, traps or reservoirs still missing, 1 missed copper deposit and 1 missed spelling. All 5 fixes below were applied and the review re-run: 0 problems.

## Fixes

| # | Table | Record | Action | Fix and source |
|---|---|---|---|---|
| 1 | petroleum_systems | PS005 | fixed | seals and salt-induced anticline and dome traps added from REF018 p. 10-11 |
| 2 | petroleum_systems | PS006 | fixed | trap styles (p. 15) and Khuff, Mabrouk and Al Bashair seals (p. 15) added from REF018 |
| 3 | petroleum_systems | PS007 | fixed | reservoirs (p. 17), traps (p. 18) and kitchen note (p. 18) added from REF018 |
| 4 | minerals | MIN046 | added | Masakivah copper deposit, contents p. 69 of REF020, missed in the first list |
| 5 | name_variants | FLD052 | added | Al Hawaisah spelling of Al Huwaisah field, REF018 p. 15 |

## Still open

- PDFs and outlines: downloads blocked in this workspace.
- Only fields named in the text of REF018 are linked to its petroleum systems; the long Table 2 field lists (p. 25) are not loaded.
- Seal and source units without a strat_units record (Rahab Shale, Haushi Limestone member, Mabrouk Shale, Al Bashair Shale, Dhahaban interval) are named in text only.
- Copper deposit grid references in REF020 are not latitude/longitude and were not converted.
- Medium confidence where the source is inconsistent: Haima Supergroup age, Khazzan-Makarem governorate.
- No Oman geohazards, groundwater, geosites, terranes or Arabic names yet; PP 560-H (Dhufar) not used because its online text covers only Yemen units.

## Second pass, 2026-12-23: full-text audit and GeoArabia papers

- Records added from GeoArabia papers: basins_petroleum 4, correlation 12, geochronology 6, geosites 6, groundwater 7, igneous_metamorphic 1, name_variants 3, petroleum_systems 3, regional_stratigraphy 43, regions 10, strat_units 58, structures 15 (168 rows).
- Sources: REF048 (Juma D. Al-Belushi, 1996); REF049 (Stuart K. Arnott, 1996); REF052 (Mohamed S.S. Al Lamki, 1996); REF068 (Henk H.J. Droste, 1997); REF077 (Van S. Mount, 1998); REF078 (Pascal D. Richard, 1998); REF085 (Jos M.J. Terken, 1999); REF091 (W. Heiko Oterdoom, 1999); REF104 (Mark F. Blood, 2001); REF117 (Frans S.P. van Buchem, 2002); REF121 (Bruce Levell, 2002); REF122 (Adrian Immenhauser, 2004); REF124 (Erwan Le Guerroué, 2005); REF126 (Joachim E. Amthor, 2005); REF133 (Mathieu Rousseau, 2006); REF139 (Lucia Angiolini, 2006); REF144 (Marc Fournier, 2006); REF151 (Michael P. Searle, 2007); REF166 (Ruben Rieu, 2008); REF177 (Lars Reuning, 2009); REF181 (Isabelle Kowalewski, 2009); REF191 (László Csontos, 2010); REF197 (David J.W. Cooper, 2011); REF199 (Michael C. Pöppelreiter, 2011); REF201 (Said A.K. Al Balushi, 2011); REF210 (Christopher J. Nicholas, 2012); REF212 (Michael H. Stephenson, 2012); REF213 (David J.W. Cooper, 2012); REF217 (Michael Obermaier, 2012); REF230 (David J.W. Cooper, 2013); REF235 (Daniel Bendias, 2013); REF236 (Marlene Maria-Louise Haase, 2013); REF245 (Mohammed Y. Ali, 2014); REF248 (Moujahed I. Al-Husseini, 2014); REF249 (Michael P. Searle, 2014); REF251 (Monique Mettraux, 2014); REF266 (Joachim E. Amthor, 2015). Each paper's text was read and each value read back against the cited page; a script then checked that every record's name occurs on the pages it cites, and each flag was checked by hand.
- Groundwater: seven aquifers and aquitards of the Oman basin from REF052 (Umm Er Radhuma, Fars/Dammam, Shammar, Nahr Umr, Haushi, Haima, Huqf), with two new units (Umm Er Radhuma Formation, Shammar Shale).
- Geosite: the Ara Formation reference section on block 6 of the Qarn Alam salt dome, with the coordinates printed in REF251.
- Haima Supergroup subdivision from REF068: Nimr, Mahatta Humaid and Safiq groups with the Amin, Mahwis, Andam (Al Bashair, Mabrouk, Barakat members), Ghudun, Saih Nihayda and Hasirah formations, in order with the existing Miqrat and Sahmah records.
- The new Sirab Formation (Ramayli, Shital, Aswad, Salutiyyat members) at the top of the Huqf Supergroup, in the Ara Group position, from REF210; the Saiwan Formation and the subsurface Haushi limestone (Sakmarian) correlated by brachiopods, from REF139.
- Third pass (all cited papers): Abu Mahara, Mirbat and Nafun groups with their formations and ages (REF124, REF166, REF248), the Khufai Formation and Al Khlata outcrops (REF048), Qishn and Jurf formations (REF122), Interior Oman Jurassic (REF133), Kharaib and Shu'aiba members and the Lekhwair field (REF117, REF049, REF054), the Al Shomou Silicilyte interval and the Ara intra-salt, Haushi and Natih petroleum systems (REF126, REF266, REF181, REF078, REF085), the Saiq and Mahil formations and three Khuff sections with printed coordinates (REF235, REF199, REF217, REF236, REF239, REF233), Ghaba salt domes and faults (REF177), the Murshid crater and Marmul field (REF121), Mid Ordovician intrusions and their 40Ar/39Ar age (REF091), Semail Ophiolite ages (REF249), the Natih-B Member (REF201), and Oman Mountains structures (REF076, REF077, REF104, REF144, REF151, REF191, REF197, REF213, REF230, REF245). The Kub Melange locality (REF195) is in the UAE.
- Review re-run on the whole database: links, duplicates, ages against lu_ics_timescale, blank text cells, record control: 0 problems.
- Coordinates: none added unless the source prints them.

### Fixes

No fixes were needed after the read-back.

### Still open

- ~~Karim and Haradh formations of the Nimr Group are named but not added (no description read).~~ Settled 2026-12-23: both added from REF068 p. 438 (SU472, SU473).
- Barakat Member and Ghudun Formation ages are not stated in the text read.
- The Sirab Formation member ages are not yet resolved in REF210.
- ~~Most other Oman GeoArabia papers are cited but not yet used for records.~~ Settled 2026-12-23: 216 of the 224 cited papers now feed records; paper_status.md explains the other 8.

## Re-review, 2026-12-23
- GeoArabia-sourced Oman rows: names and numbers checked against the papers. No number flags. The name flags are only wording, or come from REF263, whose text has no page breaks.
- GS028: the reference section and its coordinates were checked on p. 26 of REF251.
- REG053: the Saiq/Mahil equivalence with the Khuff, Sudair and Jilh is on p. 139, which is now added to its location.
- REF019 (Minerals Yearbook 2020-21): the 20 fields and 10 mine and quarry records match Table 2 (p. 61.10-61.13).
- Links I considered and left out because the source does not state them:
  - FOS0218 says Mafraq Formation, without naming the Lower or Upper part.
  - SEQ0308, SEQ0309 and SEQ0590 do not name the Saiq Formation.
- Review re-run: clean.

## Status after the row-by-row source reading, 2026-12-24

Every Oman row (507 rows citing 75 sources) was read again, one by one, against the page, table or figure it cites. Each fix is a row of change_log.csv.

Current records for this country (these counts replace any earlier "No ..." line above):

| Table | Records |
|---|---|
| basins_petroleum | 33 |
| biozones | 28 |
| fossils | 36 |
| geochemistry | 43 |
| geochronology | 8 |
| geosites | 6 |
| groundwater | 7 |
| igneous_metamorphic | 2 |
| minerals | 42 |
| palaeomagnetism | 5 |
| petroleum_systems | 7 |
| regions | 11 |
| reservoir_properties | 14 |
| sequence_stratigraphy | 157 |
| strat_units | 80 |
| structures | 28 |
| rows with coordinates | 5 |

Fixes in this reading that touch this country (15):

| Change | Table | Record | Action | Fix and source |
|---|---|---|---|---|
| CL521 | regions | REG053 | fixed | ref_location adds p. 139 (Saiq/Mahil equivalence), REF235 |
| CL525 | geochemistry | GCH0081 | fixed | country OMN and Lekhwair-7 well samples, REF117 p. 467, 487 |
| CL526 | petroleum_systems | PS028 | fixed | country codes from the 68 study locations, REF074 p. 339 |
| CL528 | structures | STR073;STR101;STR125;STR126 | fixed | country stated in the paper (REF170 p. 119; REF091 p. 467-468; REF228 p. 81, 78) |
| CL529 | strat_units | SU472;SU473;SU474;SU475;SU476 | added | units named and described in held papers but missing: Karim and Haradh (REF068 p. 438), Kial and Lisan formations (REF092), Sudair Formation of Oman (REF265) |
| CL534 | strat_units | SU398 | fixed | parent unit removed: REF048 does not name the Khufai Formation's group |
| CL536 | groundwater | AQ006 | fixed | flow rate marked as cited from Al-Lamki (1992) in REF052 p. 503 |
| CL540 | strat_units | SU282 | fixed | age filled: Early Ordovician as considered in REF068 p. 427 (had been not known) |
| CL548 | sequence_stratigraphy | SEQ0645 | fixed | age: REF147 p. 96 gives both middle Sakmarian (heading) and late Sakmarian (GTS 2004); both kept |
| CL549 | biozones | BZ0004;BZ0005 | fixed | BZ0004 keeps both host-sequence ages REF143 gives (p. 173 and p. 174); BZ0005 Middle Permian was not stated in REF143, which defers to Stephenson et al. (2003) |
| CL560 | sequence_stratigraphy | SEQ0365;SEQ0366 | fixed | age: REF192 p. 182-183 gives KS6 as tentatively Wordian and, by its orbital age, latest Roadian? to Early Capitanian; both kept; KS5 Capitanian page p. 185 added |
| CL563 | biozones | BZ0084;BZ0085 | fixed | age: REF195 text (p. 88, 93) says late Darriwilian, the figure captions mid-Darriwilian; both kept, as in the fossil rows |
| CL568 | sequence_stratigraphy | SEQ0591 | fixed | REF239 p. 182: KS5 covers the Capitanian Stage |
| CL573 | reservoir_properties | RP0073 | fixed | REF266: the < 2 to almost 40% range is on p. 157; p. 149 gives up to 40%, page added |
| CL585 | strat_units | SU075 | fixed | REF020 (web fetch): heading age Permian to mid-Cretaceous kept beside the text age; p. 9 added |
