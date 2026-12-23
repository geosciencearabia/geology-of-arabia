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

- Records added from GeoArabia papers: correlation 4, geosites 1, groundwater 7, regional_stratigraphy 13, regions 2, strat_units 21 (48 rows).
- Sources: REF052 (Mohamed S.S. Al Lamki, 1996); REF068 (Henk H.J. Droste, 1997); REF139 (Lucia Angiolini, 2006); REF210 (Christopher J. Nicholas, 2012); REF251 (Monique Mettraux, 2014). Each paper's text was read and each value read back against the cited page; a script then checked that every record's name occurs on the pages it cites, and each flag was checked by hand.
- Groundwater: seven aquifers and aquitards of the Oman basin from REF052 (Umm Er Radhuma, Fars/Dammam, Shammar, Nahr Umr, Haushi, Haima, Huqf), with two new units (Umm Er Radhuma Formation, Shammar Shale).
- Geosite: the Ara Formation reference section on block 6 of the Qarn Alam salt dome, with the coordinates printed in REF251.
- Haima Supergroup subdivision from REF068: Nimr, Mahatta Humaid and Safiq groups with the Amin, Mahwis, Andam (Al Bashair, Mabrouk, Barakat members), Ghudun, Saih Nihayda and Hasirah formations, in order with the existing Miqrat and Sahmah records.
- The new Sirab Formation (Ramayli, Shital, Aswad, Salutiyyat members) at the top of the Huqf Supergroup, in the Ara Group position, from REF210; the Saiwan Formation and the subsurface Haushi limestone (Sakmarian) correlated by brachiopods, from REF139.
- Review re-run on the whole database: links, duplicates, ages against lu_ics_timescale, blank text cells, record control: 0 problems.
- Coordinates: none added unless the source prints them.

### Fixes

No fixes were needed after the read-back.

### Still open

- Karim and Haradh formations of the Nimr Group are named but not added (no description read).
- Barakat Member and Ghudun Formation ages are not stated in the text read.
- The Sirab Formation member ages are not yet resolved in REF210.
- Most other Oman GeoArabia papers are cited but not yet used for records.
