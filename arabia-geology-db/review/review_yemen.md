# Review: Yemen

Date: 2026-12-22. Status of all records: draft.

## What was checked

- Yemen records added: basins_petroleum 15, correlation 4, igneous_metamorphic 3, lu_commodities 5, lu_lithology 1, minerals 8, name_variants 5, petroleum_systems 2, references 5, regional_stratigraphy 15, regions 2, strat_units 26, structures 5 (rows citing the five Yemen sources), plus country_code set to YEM for provinces BAS004, BAS006 and BAS009.
- Sources: REF013 PP 560-B (Geukens 1966), REF014 PP 560-C (Greenwood and Bleackley 1967), REF015 Bulletin 2202-G (Ahlbrandt 2002), REF016 Fact Sheet 2025-3047 (Schenk and others 2025), REF017 Minerals Yearbook 2020-21 Yemen (Taib 2024). Each was read and then read back against every value; REF013, REF015 and REF017 were read a third time in the review for the values the second read did not cover.
- Not used: Beydoun and others (1998), the Yemen stratigraphic lexicon, could not be read online here, so nothing is taken from it.
- Links between tables (including the new equivalent_unit_id column and the Wajid Sandstone link from the Yemen succession to SU004): all IDs resolve.
- Duplicates: none (minerals now checked by site and commodity).
- Ages against lu_ics_timescale: every Yemen age as stated maps to its ics_period (Liassic, Malm, Kimmeridgian, Tithonian, Bathonian, Callovian, Berriasian, Hauterivian, Barremian, Aptian, Albian, Tertiary and Recent included). Precambrian and 'not known' ages carry no ics_period.
- Coordinates: no Yemen source read gives coordinates, so no Yemen points were added and none needed checking.
- Required text cells: none blank.

## Result

First review run: 8 empty ics_period cells (allowed, since Precambrian and unknown ages have no ICS link) and 1 duplicate name (Safir, a site with two commodities). The review re-read found 4 record corrections. All 5 fixes below were applied and the review re-run: 0 problems.

## Fixes

| # | Table | Record | Action | Fix and source |
|---|---|---|---|---|
| 1 | basins_petroleum | FLD021 | fixed | Qamaal spelling located in the fig. 11 diagram labels, not the caption (REF015 p. 16) |
| 2 | strat_units | SU035 | fixed | Tawilah Group: lava flows on p. B13 (REF013); REF015 pages for Late Cretaceous (p. 18), post-rift (p. 21), non-petroleum-bearing (p. 15) |
| 3 | strat_units | SU047 | fixed | Meem Member is also a reservoir in the western basin (REF015 p. 15) |
| 4 | basins_petroleum | FLD016 | fixed | Alif: first petroleum discovery in 1984, located on p. 2 (REF015) |
| 5 | review check | minerals | fixed | duplicate-name check now uses site and commodity, since Safir holds salt (MIN017) and gypsum (MIN018) in REF013 p. B12 |

## Still open

- PDFs and outlines: downloads blocked in this workspace.
- PP 560-C: the online text ends near p. C31, so Kohlan Formation, Amran Group, Aden Trap Series and Aden Volcanic Series come from the contents, Table 1 and the abstract only. Jeza Formation (Table 1) not added because the table text could not be aligned.
- Sabatayn members Alif, Seen, Yah and Safir not added: REF015 lists them under the Sabatayn Formation on p. 19 but names Safer, Alif and Yan as Amran Group members on p. 15.
- Same-name units kept as separate records because their sources give different ages: Kohlan Series (SU033), Kohlan Formation (SU042), Kuhlan Formation (SU052); Amran Series (SU034) and Amran Group (SU045).
- No Yemen terranes, geochronology, geohazards, groundwater or geosites yet; no Arabic names; field coordinates not in the sources.
- Medium confidence where the source is inconsistent: Qishn Formation age, PS003 expulsion timing, Ma'rib Field governorate.
