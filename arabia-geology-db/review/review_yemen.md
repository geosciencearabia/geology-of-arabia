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

## Second pass, 2026-12-23: full-text audit and GeoArabia papers

- Records added from GeoArabia papers: basins_petroleum 2, correlation 2, geosites 1, name_variants 2, petroleum_systems 2, regional_stratigraphy 10, regions 1, strat_units 5 (25 rows).
- Sources: REF081 (Joe Brannan, 1999); REF189 (Mike H. Stephenson, 2010); REF198 (Mohammed H. Hakimi, 2011); REF206 (Mike H. Stephenson, 2011); REF221 (Reinhard F. Sachsenhofer, 2012). Each paper's text was read and each value read back against the cited page; a script then checked that every record's name occurs on the pages it cites, and each flag was checked by hand.
- New Yemen units and order: the central Marib-Shabwa Basin megasequences (REF081), placing existing units (Kohlan, Shuqra, Madbi, Lam, Sabatayn, Qishn, Tawilah) with the new Ayad and Lower and Upper Naifa formations.
- Kuhlan Formation: the lower part (Unit A) is Late Carboniferous by palynology (REF189, REF206), not the Late Triassic to Early Jurassic of the geological map; the existing Kuhlan record is left as it is and Unit A is added under it.
- Third pass (all cited papers): source-rock records for the Jurassic shales of the Masila Basin with the Wadi Taribah and Kharir fields (REF198) and for the Lam Member and Sab'atayn Formation of the Sab'atayn Basin (REF221).
- Review re-run on the whole database: links, duplicates, ages against lu_ics_timescale, blank text cells, record control: 0 problems.
- Coordinates: none added unless the source prints them.

### Fixes

No fixes were needed after the read-back.

### Still open

- The Kuhlan Formation type section has no coordinates in the papers.

## Re-review, 2026-12-23
- GeoArabia-sourced Yemen rows: names and numbers checked against the papers. No number flags. Two name flags are only wording.
- REF017 (Minerals Yearbook 2020-21): the 4 fields and 3 salt and limestone records match Table 2 (p. 67.4-67.5). Block S2 is named on p. 67.2, and Habban is named only in Table 2.
- REF015 (USGS Bulletin 2202-G): ages checked against the text.
  - Filled: SU047 Meem Member, Upper Jurassic (Kimmeridgian), and SU048 Lam Member, Upper Jurassic (Kimmeridgian-Tithonian). Both come from the labels of fig. 12 (p. 17); the text gives no age for either.
  - SU054 Naifa Formation: the source gives Berriasian on p. 21 and Tithonian on p. 17. Both are now kept, and confidence is medium.
  - SU049 Sabatayn Formation stays "not known": only its Shabwah Member is dated (Tithonian).
- REF013 (PP 560-B): unit ages match. A few start pages differ by one page from the online copy's reading (Kohlan, Amran, Trap), and cannot be settled from that copy.
- Review re-run: clean.

## Status after the row-by-row source reading, 2026-12-24

Every Yemen row (92 rows citing 13 sources) was read again, one by one, against the page, table or figure it cites. Each fix is a row of change_log.csv. Could not check: the web copy of PP 560-C (REF014) ends before p. C31, so the Ghabar Group page could not be seen; its description was checked in the abstract.

Current records for this country (these counts replace any earlier "No ..." line above):

| Table | Records |
|---|---|
| basins_petroleum | 20 |
| fossils | 1 |
| geochemistry | 10 |
| geosites | 1 |
| igneous_metamorphic | 3 |
| minerals | 8 |
| petroleum_systems | 5 |
| regions | 3 |
| reservoir_properties | 6 |
| strat_units | 31 |
| structures | 4 |
| rows with coordinates | 0 |

Fixes in this reading that touch this country (8):

| Change | Table | Record | Action | Fix and source |
|---|---|---|---|---|
| CL519 | strat_units | SU047;SU048 | filled | age from fig. 12 labels, REF015 p. 17 |
| CL520 | strat_units | SU054 | fixed | both ages kept: Berriasian (p. 21) and Tithonian (p. 17), REF015 |
| CL526 | petroleum_systems | PS028 | fixed | country codes from the 68 study locations, REF074 p. 339 |
| CL580 | strat_units | SU034;SU038 | fixed | REF013 (web fetch): pages added where the age label (B4) and the interbedding statement (B3) are |
| CL581 | strat_units | SU039 | fixed | REF014 (web fetch): Precambrian age is from Table 1 (p. C2), page added |
| CL582 | petroleum_systems | PS004 | fixed | REF016 (web fetch): reservoirs split by assessment unit as the fact sheet gives them; Harshiyat wording |
| CL583 | strat_units | SU057 | fixed | REF016: wording as in the source (mixed Type III and II source rocks) |
| CL584 | basins_petroleum | FLD026 | fixed | REF017 (web fetch): note no longer calls the governorate and basin statements inconsistent; pages given |
