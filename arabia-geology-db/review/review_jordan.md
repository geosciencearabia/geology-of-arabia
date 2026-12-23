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
- Al Quwayrah-Al Mudawwarah zone is described but not formally named a fracture zone in the source.
- Ajloun marble entry has a 'Valley, Karak' fragment whose meaning is unclear in the table.
- Hamza and Risha fields are not linked to a petroleum system: no source read assigns them.
- No Jordan aquifers, ages, geohazards, geosites, coordinates or Arabic names; no PDFs or outlines (downloads blocked).

## Second pass, 2026-12-23: full-text audit and GeoArabia papers

- Records added from GeoArabia papers: geosites 2 (2 rows).
- Sources: REF260 (John H. Powell, 2015). Each paper's text was read and each value read back against the cited page; a script then checked that every record's name occurs on the pages it cites, and each flag was checked by hand.
- Geosites: Saramuj Formation type section and the Jafr-1 well reference section of the Ma'an and Jafr formations, with coordinates from REF260.
- Review re-run on the whole database: links, duplicates, ages against lu_ics_timescale, blank text cells, record control: 0 problems.
- Coordinates: none added unless the source prints them.

### Fixes

No fixes were needed after the read-back.

### Still open

- Jordan GeoArabia papers other than REF260 are cited but not yet used for records.
