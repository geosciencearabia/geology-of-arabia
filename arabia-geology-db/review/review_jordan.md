# Review: Jordan

Date: 2026-12-22. Status of all records: draft.

## What was checked

- Jordan records added: basins_petroleum 4, igneous_metamorphic 1, lu_commodities 7, minerals 37, name_variants 3, references 2, regional_stratigraphy 32, regions 1, strat_units 34, structures 3 (115 data rows citing REF032, REF033).
- Sources: REF032 PP 560-I (Bender 1975); REF033 Minerals Yearbook 2020-21 Jordan (Taib 2025). Each was read, read back against every value, and read again in the review for the values the second read did not cover.
- Links between tables: all IDs resolve.
- Duplicates: none.
- Ages against lu_ics_timescale: every age as stated maps to its ics_period; Precambrian, Infracambrian and 'not known' ages carry no ics_period.
- Coordinates: no Jordan source read gives latitude/longitude, so no points were added.
- Required text cells: none blank.

## Result

First review run: 0 problems after the age check word list was extended. The read-back of both sources found 7 records to correct, and the Saq correlations were linked to the new Jordan units. All 9 fixes below were applied and the review re-run: 0 problems.

## Fixes

| # | Table | Record | Action | Fix and source |
|---|---|---|---|---|
| 1 | minerals | MIN094 | fixed | second operator Sufian Nusair Assoc. added (REF033 Table 2, p. 55.8) |
| 2 | minerals | MIN107 | fixed | feldspar record added; the Qanasieh mine is listed under feldspar as well as kaolin (REF033 Table 2, p. 55.8) |
| 3 | minerals | MIN111;MIN112 | fixed | split into two records: Jana Carbonate Co. at Al Qatranah area, Manaseer Carbonate Co. at Al Qatranah area, Karak (REF033 Table 2, p. 55.10) |
| 4 | strat_units | SU098 | fixed | page set to p. 115-116; the 350 m thickness is on p. 116 (REF032) |
| 5 | strat_units | SU101 | fixed | note now gives the age basis as printed: Early Ordovician (Arenigian?) trace fossils in intercalated shale (REF032 p. 116) |
| 6 | strat_units | SU126 | fixed | carnallite added to the lithology note (REF032 p. 121) |
| 7 | igneous | IGN022 | fixed | Djebel ed Drouz and Wadi Hauran names and 45,000 km2 area cited to p. 123 (REF032) |
| 8 | correlation | COR002;COR003;COR004 | fixed | Quweira, Umm Sahm and Ram Sandstones linked to their Jordan records SU098, SU102, SU101 with equivalent_unit_id; country JOR from REF032 |
| 9 | review check | strat_units | fixed | age check word list: Caradocian, Ashgillian, Llanvirnian, Llandoverian, Neocomian, Maestrichtian, Danian, Neogene; Upper Proterozoic carries no ics_period |

## Still open

- The PP 560-I text read online ends before its economic geology section; that section is not yet used.
- Belqa Group has no age range for the group as a whole in the source; age left not known.
- ~~Al Quwayrah-Al Mudawwarah zone is described but not formally named a fracture zone in the source.~~ Settled 2026-12-24: the source calls it a northwest-striking fracture zone between the two towns (p. 122-123); the record name is built from the town names (STR023).
- ~~Ajloun marble entry has a 'Valley, Karak' fragment whose meaning is unclear in the table.~~ Settled 2026-12-23: read as Ajloun, Jordan Valley, Karak (MIN109).
- Hamza and Risha fields are not linked to a petroleum system: no source read assigns them.
- No Jordan aquifers, ages, geohazards, geosites, coordinates or Arabic names; no PDFs or outlines (downloads blocked).

## Second pass, 2026-12-23: full-text audit and GeoArabia papers

- Records added from GeoArabia papers: correlation 6, geochronology 6, geosites 8, igneous_metamorphic 2, name_variants 2, regional_stratigraphy 23, regions 4, strat_units 32 (83 rows).
- Sources: REF173 (Harald G. Dill, 2009); REF207 (John H. Powell, 2011); REF218 (John H. Powell, 2012); REF231 (Michael H. Stephenson, 2013); REF242 (Mohammad Alqudah, 2014); REF252 (John H. Powell, 2014); REF260 (John H. Powell, 2015); REF262 (Mohammad Ali Hussein, 2015). Each paper's text was read and each value read back against the cited page; a script then checked that every record's name occurs on the pages it cites, and each flag was checked by hand.
- Geosites: Saramuj and Umm Ghaddah type sections and the Jafr-1 well reference section, with coordinates from REF260; Salib and Umm Irna type sections without coordinates.
- New units: the Cambrian Ram Group (Salib, Burj with three members, Abu Khusheiba, Umm Ishrin) from REF252, the Ediacaran Araba Complex (Safi Group, Saramuj, Haiyala, Umm Ghaddah) from REF260, and the Permian Umm Irna Formation from REF231. The Burj Formation and Saramuj Formation are linked to the PP 560-I records (SU099, SU096) as the same units.
- Cretaceous to Eocene outcrop order for central and south Jordan from REF207: Kurnub (Aarda, Subeihi), six Ajlun formations, the Belqa formations with the Amman Silicified Limestone and Al Hisa Phosphorite, and the Dana Conglomerate; group ages from that paper are kept beside the PP 560-I ages as geochronology records.
- Third pass (all cited papers): the Mujib Chalk, Tafilah and Dhiban Chalk members of the Wadi Umm Ghudran Formation (REF218), oil shale ages from nannofossils and cores (REF242, REF262, REF253, REF243), and the Jerash and Sultani reference sections (REF173).
- Recheck of first-pass papers: Wadi al-Mahraka, where the Umm Ghaddah Formation lies on the Saramuj Formation (REF260).
- Review re-run on the whole database: links, duplicates, ages against lu_ics_timescale, blank text cells, record control: 0 problems.
- Coordinates: none added unless the source prints them.

### Fixes

No fixes were needed after the read-back.

### Still open

- ~~The Cretaceous-Eocene lithostratigraphy paper (REF207) is cited but not yet used: its formations need a full read.~~ REF207 now feeds records (strat_units, sequence_stratigraphy, regions).
- Umm Ishrin age is given only as Cambrian (no body fossils).

## Re-review, 2026-12-23
- GeoArabia-sourced Jordan rows: names and numbers checked against the papers. No number flags. The two nannofossil-zone flags are names given in short form on the cited pages (R. cuspis, D. saipanensis), and the rest are only wording.
- REF033 (Minerals Yearbook 2020-21): the 37 mine and quarry records, Risha and Hamza match Table 2 (p. 55.8-55.10).
- Fixed: MIN109 is now "Quarries at Ajloun, Jordan Valley, Karak". The location is split over two lines of the table; it was recorded before as Ajloun only, with a note on the fragment.
- Review re-run: clean.

## Status after the row-by-row source reading, 2026-12-24

Every Jordan row (166 rows citing 14 sources) was read again, one by one, against the page, table or figure it cites. Each fix is a row of change_log.csv.

Current records for this country (these counts replace any earlier "No ..." line above):

| Table | Records |
|---|---|
| basins_petroleum | 4 |
| biozones | 10 |
| fossils | 4 |
| geochemistry | 7 |
| geochronology | 6 |
| geosites | 8 |
| igneous_metamorphic | 3 |
| minerals | 38 |
| regions | 5 |
| reservoir_properties | 1 |
| sequence_stratigraphy | 10 |
| strat_units | 66 |
| structures | 4 |
| rows with coordinates | 5 |

Fixes in this reading that touch this country (8):

| Change | Table | Record | Action | Fix and source |
|---|---|---|---|---|
| CL522 | minerals | MIN109 | fixed | location read as Ajloun, Jordan Valley, Karak (REF033 Table 2, p. 55.10) |
| CL527 | minerals | MIN133 | fixed | country codes JOR;SAU;IRQ;SYR from REF228 p. 73-78 |
| CL528 | structures | STR073;STR101;STR125;STR126 | fixed | country stated in the paper (REF170 p. 119; REF091 p. 467-468; REF228 p. 81, 78) |
| CL554 | sequence_stratigraphy | SEQ0567;SEQ0569 | fixed | age: REF173 does not date MFS K100/K110 or K180; ages now give the host units' ages (Kurnub Aptian-Albian p. 104; Muwaqqar Maastrichtian to Paleocene p. 120) |
| CL565 | geosites | GS031 | fixed | coordinates: REF231 p. 18 gives N 31°38'24.2'', E 35°35'05'' for the Wadi Himara type section; the row had none |
| CL570 | strat_units | SU250 | fixed | REF252: second age statement (p. 87, to Darriwilian) added to notes |
| CL590 | strat_units | SU111;SU115;SU124 | fixed | REF032 (web fetch): Ajlun Group has no stated age (members span Cenomanian-Santonian); massive limestone age is on p. 119; lower syntectonic conglomerate has no stated age, fossil evidence given instead |
| CL594 | structures | STR023 | fixed | REF032 (web fetch): the source does call it a fracture zone (p. 122-123); note corrected |
