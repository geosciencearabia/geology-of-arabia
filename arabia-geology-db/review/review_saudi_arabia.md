# Review: Saudi Arabia and the Arabian Shield

Date: 2026-12-22. Status of all records: draft.

## What was checked

- 235 data records in 16 tables, 82 lookup rows in 5 tables, and 12 references.
- Every source was read online again and each value checked against it: REF001 ICS chart, REF002 UN M49, REF003 OFR 97-470B, REF004 PP 560-D, REF005 OFR 85-239, REF006 OFR 88-606 (abstract), REF007 Doebrich and others 2007 (abstract), REF008 PP 1862-A, REF009 PP 1862-D, REF010 Minerals Yearbook 2022, REF012 Bulletin 2202-H. REF011 is the project's working country list.
- Links between tables: every ID in a link column points to an existing record.
- Duplicates: no repeated IDs and no repeated names within a table.
- Ages against lu_ics_timescale: every strat_units age as stated maps to its ics_period; every dated age in geochronology falls inside the ICS range (Tonian to Ediacaran for the Shield, Quaternary for Harrat Rahat).
- Coordinates: 11 points (geochronology GEO013-GEO023), all from REF009 Table 2 (WGS 1984 UTM zone 37N), converted and checked by a reverse conversion (within 0.05 m). All lie at 24.09-24.42 N, 39.50-39.96 E, the northern Harrat Rahat area near Al Madinah that the source describes in Saudi Arabia. A check against a Saudi Arabia boundary file was not possible: no boundary data can be downloaded here.
- Required text cells: none left blank; values the source does not give are 'not known', fields that do not apply are 'not applicable'.
- PP 560-D page numbers: the contents text is garbled; pages were confirmed by aligning the printed page list with the contents entries from the last entry (Dhruma Formation, D42) backward.

## Result

First run: 66 blank text cells, 0 broken links, 0 duplicates, 0 age conflicts, 0 coordinate problems. Re-reading the sources found missing operators, page locations, scale and age details, and the three missing units. All 19 fixes below were applied and the review re-run: 0 problems.

## Fixes

| # | Table | Record | Action | Fix and source |
|---|---|---|---|---|
| 1 | minerals | MIN002 | fixed | operator added: Ma'aden Industrial Minerals Co. (MIMC), REF010 Table 2 p. 59.8 (printed Ma'dden) |
| 2 | minerals | MIN015 | fixed | operator added: Ma'aden Industrial Minerals Co. (MIMC), REF010 Table 2 p. 59.10 |
| 3 | petroleum_systems | PS002 | fixed | trap_type now from REF012 abstract p. 3 (said of both systems) plus assessment unit names p. 4 |
| 4 | strat_units | SU029 | added | Qalibah Formation, Early Silurian, REF012 p. 11 |
| 5 | strat_units | SU030 | added | Qusaiba Member of the Qalibah Formation, Lower Silurian, shale, REF012 p. 11, 16 |
| 6 | strat_units | SU031 | added | Unayzah Formation, two ages in source, REF012 p. 12, 19, 20 |
| 7 | strat_units | all | fixed | parent_unit_id column added (Qusaiba Member -> Qalibah Formation); strat_site_unit_id set to not known |
| 8 | petroleum_systems | PS001 | fixed | source_unit_ids -> SU030; reservoir_unit_ids add SU031 (REF012 p. 16, 19) |
| 9 | igneous_metamorphic | IGN010-IGN014 | fixed | ref_location set to printed pages in REF009: bla p. 2, trg p. 22, bdu p. 6, bms and han3 fig. 7 legend p. 22 |
| 10 | map_units | all | fixed | map_scale: northern areas from 1:5,000,000 UNESCO map, REF003 text |
| 11 | references | REF003 | fixed | notes: compilation sources and scales from REF003 text |
| 12 | basins_petroleum | BAS001-BAS043 | fixed | blank country_code set to not known (REF003 gives no countries per province) |
| 13 | regions | REG002 | fixed | blank country_code set to not known |
| 14 | correlation | COR001-COR004 | fixed | blank equivalent_country_code set to not known |
| 15 | geochronology | GEO006,GEO007,GEO010,GEO011,GEO012 | fixed | blank rock_type and uncertainty_basis set to not applicable, not known or not stated |
| 16 | lu_unit_ranks | RNK01-RNK06 | fixed | blank ref_location set to not applicable |
| 17 | references | REF002,REF011 | fixed | blank year, url, licence, access set to not known or not applicable |
| 18 | terranes | TER001 | fixed | age now gives both values in REF005: >950 to 690 Ma (p. 1) and 950+ to 680 Ma (p. 38, 40); confidence medium |
| 19 | igneous_metamorphic | IGN001 | fixed | description marked as the authors' interpretation (REF006 abstract) |

## Still open

- PDFs in references/ and map outlines: downloads blocked in this workspace (pubs.usgs.gov, sciencebase.gov, stratigraphy.org).
- Dukhan field (in PS002 charged_fields text, no field record): left for Qatar.
- Hazmiyah and Dammam: named as Khuff reservoirs in REF012 but not tied to a petroleum system; not linked.
- Other Saudi petroleum systems (e.g. Widyan Basin-Interior Platform) not yet added.
- ~~groundwater and geosites: no records.~~ Now 1 groundwater and 43 geosite records for Saudi Arabia (2026-12-23). Arabic names only in lu_countries. strat_site_unit_id not known. Central and northern regional splits not sourced.
- Records with medium confidence keep the source's own inconsistency in notes (e.g. Unayzah age, Kharj age, Hijaz-Asir end date, Manifa onshore/offshore).

## Second pass, 2026-12-23: full-text audit and GeoArabia papers

- Records added from GeoArabia papers: basins_petroleum 9, correlation 11, geochronology 39, geohazards 1, geosites 43, groundwater 1, igneous_metamorphic 9, name_variants 14, petroleum_systems 2, regional_stratigraphy 69, regions 10, strat_units 73, structures 27, terranes 9 (317 rows).
- Sources: REF043 (Ramon J.H. Loosveld, 1996); REF050 (Geraint Wyn Hughes, 1996); REF051 (Franz O. Meyer, 1996); REF062 (Louis Christian, 1997); REF063 (Daniel S. Evans, 1997); REF073 (Lawrence E. Wender, 1998); REF079 (Ruud Weijermars, 1998); REF082 (Sa'id A. Al-Hajri, 1999); REF083 (Ruud Weijermars, 1999); REF086 (Ruud Weijermars, 1999); REF088 (Mahdi A. Abu-Ali, 1999); REF092 (G. Wyn Hughes, 1999); REF099 (Moujahed I. Al-Husseini, 2000); REF100 (Geraint Wyn Hughes, 2000); REF106 (Muhittin Senalp, 2001); REF115 (Pierre Nehlig, 2002); REF120 (Jean M. Philip, 2002); REF131 (Denis Vaslet, 2005); REF132 (Daniel Vachard, 2005); REF134 (Sylvie Crasquin-Soleau, 2006); REF135 (Régis Chirat, 2006); REF138 (Moujahed Al-Husseini, 2006); REF140 (Alda Nicora, 2006); REF145 (Lucia Angiolini, 2006); REF160 (Geraint Wyn ap Gwilym Hughes, 2008); REF161 (Yves-Michel Le Nindre, 2008); REF168 (Raymond Énay, 2009); REF174 (Moujahed Al-Husseini, 2009); REF190 (Robert W. O'B. Knox, 2010); REF204 (Moujahed Al-Husseini, 2011); REF211 (Benoît Issautier, 2012); REF224 (John Melvin, 2013); REF240 (Allen S. Neville, 2014); REF241 (Mohammed Al-Fahmi, 2014); REF254 (Robert E. Tubbs Jr., 2014); REF256 (G. Wyn Hughes, 2014); REF258 (Moujahed Al-Husseini, 2015); REF259 (Hussain Fahad Al-Ajmi, 2015). Each paper's text was read and each value read back against the cited page; a script then checked that every record's name occurs on the pages it cites, and each flag was checked by hand.
- Full-text audit: REF006 (Pallister et al. 1988) and REF007 (Doebrich et al. 2007) are abstract-only and were removed. Re-sourced from REF115 (Nehlig, Genna and Asfirane 2002): TER008, TER009, STR003, STR004, STR005, IGN001, IGN003, LIT008, LIT009, LIT010. Removed, as no full-text source read supports them: IGN002 (Bir Tuluhah complex), IGN004 (Urd ophiolite), GEO008-GEO012. Each change is in change_log.csv.
- STR004 renamed Yanbu suture zone and STR005 renamed Bi'r Umq suture zone, the names used in REF115; IGN001 renamed Jabal al Wask ophiolite. The old names are kept as name variants where a full-text source uses them.
- Geosites: 21 type and reference sections with the coordinates their papers print (Khuff, Qasim, Jauf, Biyadh, Sallah, Wasia, Hanifa, Dam, Adaffa and Wadi Waqb units). Where a section is a traverse, the first point is given and the rest is in notes. Each point was checked inside a rough Saudi box.
- Khuff Formation members (Ash Shiqqah, Huqayl, Duhaysan, Midhnab, Khartam) with their biostratigraphic ages from REF131, and the central Saudi Cretaceous to Paleocene outcrop units (Sallah, Huraysan, Majma, Qibah, Malihah formations; Khanasir, Hajajah, Lina members of the Aruma) with their subsurface correlations from REF161.
- Third pass (all cited papers): Devonian Tawil and Jubah formations (REF082), Paleozoic petroleum systems and fields (REF063, REF073, REF088), Late Triassic and Jurassic members of the Minjur to Hith (REF174), the Jibalah and Thalbah groups (REF204, REF258), Dammam Dome, East Arabian Block and Amar Collision structures (REF086, REF079, REF099), Aruma ages, the Al Kharj section and a karst hazard (REF120, REF083), the Wadi ad Dawasir 'delta' (REF168), Khuff fossil localities (REF135, REF145, REF140, REF134), the Wajid Group and its aquifer (REF259, REF156, REF224), five buried crater structures with their printed centres (REF240), Midyan Red Sea units (REF254, REF256), Unayzah members (REF190), the Shu'aiba at Shaybah (REF100) and Minjur sections (REF211).
- Fields added from the table of super-giant Middle East oil fields (REF062), with primary reservoir and rounded recoverable oil: Abu Sa'fah.
- Recheck of first-pass papers: geosites with printed coordinates: four Qasim Formation measured sections and Jal As-Saqiyah (REF106), the Cole et al. Khuff section (REF131), wells AZ 274 and AZ 24 (REF161), the Hawtah Member roadcut and borehole WLBN-1 (REF160).
- Review re-run on the whole database: links, duplicates, ages against lu_ics_timescale, blank text cells, record control: 0 problems.
- Coordinates: none added unless the source prints them.

### Fixes

No fixes were needed after the read-back.

### Still open

- Afif terrane (new, REF115) and TER002 Afif province (REF005) may cover the same area; not merged.
- Hanifa reference section: the figure caption and the text of REF160 give two longitudes; the caption value is used and the other is in notes.
- ~~Other Saudi GeoArabia papers are cited but not yet used for records.~~ Settled 2026-12-23: 216 of the 224 cited papers now feed records; paper_status.md explains the other 8.

## Re-review, 2026-12-23
- GeoArabia-sourced Saudi rows: every name and every number checked against the cited paper's text. One flag, RP0086, is a unit conversion from 10 Darcy to 10,000 mD, which its notes already state.
- REF010 (Minerals Yearbook 2022): all 15 fields and 16 mine records match Table 2 and the p. 59.4 narrative (names, operators, regions, onshore/offshore).
- REF004 (PP 560-D): all 28 unit ages match the contents. The online text confirms Saq Sandstone begins on p. D20 as recorded. The other page numbers could not be read in the online copy.
- Links completed: SEQ0371 Sudair SB now links the Khuff Formation and Sudair Shale; RP0038 (Khuff-C porosity, Ghawar) now links the Khuff Formation.
- Blanks filled from the source's own words: rock_type for 13 Shield samples named by rock in REF115 (gneiss, leucogranite, tonalite, granodiorite, rhyolite, dacite), and for 6 Harrat Rahat ages from their units' names in REF009 (basalt, trachyte, hawaiite). Units bsof, bnof and bcef have no rock name in the source and stay "not known".
- Review re-run: clean.

## Status after the row-by-row source reading, 2026-12-24

Every Saudi Arabia row (750 rows citing 76 sources) was read again, one by one, against the page, table or figure it cites. Each fix is a row of change_log.csv. Could not check: the web copy of PP 560-D (REF004) ends at p. D21, so the formation ages were checked against its contents, but the section pages D22 to D91 cited for SU002-SU028 could not be seen.

Current records for this country (these counts replace any earlier "No ..." line above):

| Table | Records |
|---|---|
| basins_petroleum | 24 |
| biozones | 39 |
| fossils | 190 |
| geochemistry | 51 |
| geochronology | 57 |
| geohazards | 3 |
| geosites | 43 |
| groundwater | 1 |
| igneous_metamorphic | 22 |
| minerals | 17 |
| petroleum_systems | 5 |
| regions | 13 |
| reservoir_properties | 40 |
| sequence_stratigraphy | 85 |
| strat_units | 111 |
| structures | 33 |
| terranes | 16 |
| rows with coordinates | 53 |

Fixes in this reading that touch this country (21):

| Change | Table | Record | Action | Fix and source |
|---|---|---|---|---|
| CL515 | sequence_stratigraphy | SEQ0371 | linked | unit_id set to SU005;SU006 (Khuff/Sudair boundary, REF192 p. 171) |
| CL516 | reservoir_properties | RP0038 | linked | unit_id set to SU005 (Khuff-C reservoir, REF114 p. 81) |
| CL517 | geochronology | GEO034;GEO035;GEO037;GEO038;GEO043;GEO044;GEO045;GEO047;GEO048;GEO049;GEO050;GEO051;GEO052 | filled | rock_type from the sample name printed in REF115 |
| CL518 | geochronology | GEO013;GEO014;GEO015;GEO021;GEO022;GEO023 | filled | rock_type from the unit name in REF009 (basalt, trachyte, hawaiite) |
| CL526 | petroleum_systems | PS028 | fixed | country codes from the 68 study locations, REF074 p. 339 |
| CL527 | minerals | MIN133 | fixed | country codes JOR;SAU;IRQ;SYR from REF228 p. 73-78 |
| CL529 | strat_units | SU472;SU473;SU474;SU475;SU476 | added | units named and described in held papers but missing: Karim and Haradh (REF068 p. 438), Kial and Lisan formations (REF092), Sudair Formation of Oman (REF265) |
| CL530 | biozones | BZ0112;BZ0113;BZ0114;BZ0115;BZ0116 | linked | Kial and Lisan zone rows now link SU474 and SU475 |
| CL535 | geosites | GS043 | fixed | note reworded to the paper: nineteen vertical successions define three cycle types; p. 445 added; stale 'abstract read' wording removed (REF051) |
| CL544 | biozones | BZ0008;BZ0009 | fixed | BZ0008 note: no age given for the zone (stale 'part read' wording); BZ0009 age filled: basal palynoflora late Eifelian (REF082 p. 63) |
| CL545 | reservoir_properties | RP0021;RP0022;RP0023;RP0024;RP0025 | fixed | field link changed from the Hawiyah gas-condensate field (Jauf) to the Ghawar field: REF095 studies the Arab-D in the Hawiyah area of Ghawar (p. 355) |
| CL546 | fossils | FOS0022;FOS0027 | fixed | note added: the plate caption of REF103 gives a different age or quadrangle from the text; both kept |
| CL548 | sequence_stratigraphy | SEQ0645 | fixed | age: REF147 p. 96 gives both middle Sakmarian (heading) and late Sakmarian (GTS 2004); both kept |
| CL549 | biozones | BZ0004;BZ0005 | fixed | BZ0004 keeps both host-sequence ages REF143 gives (p. 173 and p. 174); BZ0005 Middle Permian was not stated in REF143, which defers to Stephenson et al. (2003) |
| CL553 | sequence_stratigraphy | SEQ0565;SEQ0566 | fixed | age: REF168 p. 41-42 dates only the T/R cycle (Callovian to basal Tithonian), not J40 (Callovian) or J50 (Oxfordian) themselves |
| CL555 | strat_units | SU347;SU348;SU349;SU350;SU351;SU352;SU353;SU354;SU355;SU356 | fixed | age: REF174 p. 168 and 171 give member stage assignments that differ from the chrono-sequence ages used; both kept; p. 171 labels the Tuwaiq T-units the other way round, noted |
| CL571 | strat_units | SU379 | fixed | REF259: both age statements kept (p. 49 summary; p. 58 text) |
| CL572 | strat_units | SU382 | fixed | REF259 p. 64: Sakmarian depositional age added beside the summary age |
| CL577 | geochronology | GEO002 | fixed | REF005 (web fetch): text p. 19 gives sample 111564, tables 111566; both kept |
| CL578 | terranes | TER007 | fixed | REF005: model-1 statement is on p. 23, page added |
| CL579 | petroleum_systems | PS001 | fixed | REF012 (web fetch) p. 21-22: Khuff seal is anhydrites, carbonate rocks and shale beds, not shales alone |
