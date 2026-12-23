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
- groundwater and geosites: no records. Arabic names only in lu_countries. strat_site_unit_id not known. Central and northern regional splits not sourced.
- Records with medium confidence keep the source's own inconsistency in notes (e.g. Unayzah age, Kharj age, Hijaz-Asir end date, Manifa onshore/offshore).

## Second pass, 2026-12-23: full-text audit and GeoArabia papers

- Records added from GeoArabia papers: basins_petroleum 4, correlation 5, geochronology 28, geosites 21, igneous_metamorphic 9, name_variants 9, regional_stratigraphy 15, regions 2, strat_units 13, structures 9, terranes 8 (123 rows).
- Sources: REF043 (Ramon J.H. Loosveld, 1996); REF092 (G. Wyn Hughes, 1999); REF106 (Muhittin Senalp, 2001); REF115 (Pierre Nehlig, 2002); REF131 (Denis Vaslet, 2005); REF138 (Moujahed Al-Husseini, 2006); REF160 (Geraint Wyn ap Gwilym Hughes, 2008); REF161 (Yves-Michel Le Nindre, 2008); REF241 (Mohammed Al-Fahmi, 2014). Each paper's text was read and each value read back against the cited page; a script then checked that every record's name occurs on the pages it cites, and each flag was checked by hand.
- Full-text audit: REF006 (Pallister et al. 1988) and REF007 (Doebrich et al. 2007) are abstract-only and were removed. Re-sourced from REF115 (Nehlig, Genna and Asfirane 2002): TER008, TER009, STR003, STR004, STR005, IGN001, IGN003, LIT008, LIT009, LIT010. Removed, as no full-text source read supports them: IGN002 (Bir Tuluhah complex), IGN004 (Urd ophiolite), GEO008-GEO012. Each change is in change_log.csv.
- STR004 renamed Yanbu suture zone and STR005 renamed Bi'r Umq suture zone, the names used in REF115; IGN001 renamed Jabal al Wask ophiolite. The old names are kept as name variants where a full-text source uses them.
- Geosites: 21 type and reference sections with the coordinates their papers print (Khuff, Qasim, Jauf, Biyadh, Sallah, Wasia, Hanifa, Dam, Adaffa and Wadi Waqb units). Where a section is a traverse, the first point is given and the rest is in notes. Each point was checked inside a rough Saudi box.
- Khuff Formation members (Ash Shiqqah, Huqayl, Duhaysan, Midhnab, Khartam) with their biostratigraphic ages from REF131, and the central Saudi Cretaceous to Paleocene outcrop units (Sallah, Huraysan, Majma, Qibah, Malihah formations; Khanasir, Hajajah, Lina members of the Aruma) with their subsurface correlations from REF161.
- Review re-run on the whole database: links, duplicates, ages against lu_ics_timescale, blank text cells, record control: 0 problems.
- Coordinates: none added unless the source prints them.

### Fixes

No fixes were needed after the read-back.

### Still open

- Afif terrane (new, REF115) and TER002 Afif province (REF005) may cover the same area; not merged.
- Hanifa reference section: the figure caption and the text of REF160 give two longitudes; the caption value is used and the other is in notes.
- Other Saudi GeoArabia papers are cited but not yet used for records.
