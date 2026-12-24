# Review: tables built from article data (stage 3, 2026-12-23)

Draft records. Each row was read against its paper; page, table or figure is in ref_location.

## sequence_stratigraphy

- Rows: see README. Sources: GeoArabia time-scale notes (MFS age tables, orbital calibrations), regional syntheses and basin studies.
- Checks run: links to strat_units, regions and references; stated age words against ics_period; duplicate names within one scheme and source; each name checked on its cited page.
- Model ages (orbital-forcing scales, time-scale recalibrations) are kept and marked in value_type; where two papers give different ages for the same surface, both rows are kept.

### Fixes
- MFS age table (REF158): pages corrected to p. 168-169 after checking the PDF page index.
- AROS-JK Figure 2 (REF159): page corrected to p. 91.
- Lower KS4 grainstones (REF236 row): age set to not known; the paper gives no age for KS4 itself.
- Sinjar Oligocene sequences 2 and 3 (REF193): name no longer carries the section name, which the page does not give.
- Qasim Formation and its Hanadir, Kahfah, Ra'an and Quwarah members were missing from strat_units; added from REF106 so that sequences can link to them.

## biozones

- Rows: see README. Sources: 26 papers (Permian and Devonian palynozone schemes, Ordovician graptolite and PDO palynozones, Jurassic-Cretaceous foraminiferal, algal and dinocyst zones, Cenozoic planktonic and nannofossil zones).
- Checks run: links to strat_units and references; stated age words against ics_period; duplicate names within one source; each zone name checked on its cited page.
- Zone assignments a paper takes from earlier work are marked "stated (cited)"; positions inferred from bracketing units are marked "inferred". Zones whose ages appear only on charts and not in the text were left out.

### Fixes
- Saiwan brachiopod zone (REF139): subgenus corrected to Neospirifer (Quadrospira).
- Qatar dinocyst zones (REF119): Table 3 page corrected to p. 684.
- Lisan formation zones (REF092): page set to p. 529-530, where the formation and its zones are named.
- Haima palynozones 1108 and 1003 (REF068): ics_period now covers both periods named in the stated ages.
- Ordovician graptolite zones (REF195): the row "artus Zone (upper part)" was wrong; the paper places the Welsh Hope Shale, not the Oman core, in that zone. Replaced by the murchisoni Zone for Ghaba-1 core 22 (Figure 6, p. 88-89); the Baqlah-1 row now reads mid-Darriwilian as in Figure 8.
- Added after the first push: three Khuff brachiopod assemblage zones of Interior Oman (cited in REF145) and the Borelis melo melo Local Range Zone of the Dam Formation, Qatar (REF111).

## fossils

- Rows: see README. Sources: 15 papers. Systematic papers give one row per taxon (Jurassic gastropods of central Saudi Arabia, Oman Cretaceous and Jurassic ammonites, Khuff nautiloids, brachiopods and conodont, new Zagros fusulinids, a new Socotra foraminifer); assemblage papers give one row per taxon per member or sample (Khuff foraminifers and algae, Khuff ostracods, Rann Formation trilobites and conodonts).
- taxon_status keeps the paper's own words (new species, new genus, recorded, cf., aff., open nomenclature). Ages are those the paper gives for the occurrence or, where marked, the species range it cites.
- Checks run: links to strat_units and references; stated age words against ics_period; duplicates by taxon, source, unit and locality; each taxon checked on its cited page.
- Two papers (REF208, REF263) and one more (REF227) came from text without page breaks; their pages were taken from the running page footers.

### Fixes
- Kosmomphalus reticulatus (REF103): an author name added by mistake was removed.
- Colpomphalus tuwayquensis (REF103): a note on a preoccupied name belonged to another taxon (Delpey's C. altus) and was removed.
- Khuff foraminifers (REF132): author citations restored as printed ("in" citations, diacritics); the Ash Shiqqah entry kept as "hemigordiids" as printed.
- Conodont "Jinogondolella" cf. altaduensis (REF135): age set to not known; the Capitanian age the paper cites for the genus elsewhere is in the note.
- Khuff ostracods (REF134): upper Khartam age reworded to "Triassic (Table 1)".
- Thambites planus (REF208): status reworded to "recorded (described)"; the paper does not claim the first Oman record.

## geochemistry

- Rows: see README. Sources: 38 papers. Values are those the papers state in their text (abstracts, results, conclusions): TOC, hydrogen index, Tmax, vitrinite reflectance, carbon, oxygen, strontium and calcium isotopes, and a few derived values (palaeotemperature, generation onset temperature, model inputs).
- value keeps the paper's own form (single value, range, "up to", "about"); statistic says which. value_type marks values taken from earlier work (stated (cited)), interpreted values and model inputs.
- Values the papers quote only from outside the Arabian Plate (for example northern Sinai, Tethyan reference curves, published seawater curves) were left out. Values that appear only in tables or charts were not taken in this pass.
- Checks run: links to strat_units, basins_petroleum (fields) and references; every number in value found in its paper's text; page checked for each statement.

### Fixes
- One Jordan reflectance value (0.6-0.7% Rr) was dropped before release because the paper gives it for northern Sinai, not Jordan.

## reservoir_properties

- Rows: see README. Sources: 36 papers. Porosity, permeability and net-to-gross values as the papers state them for a named unit, field or interval; the interval or facies is in the note.
- Values a paper takes from earlier work are marked medium confidence with the cited author in the note. Analogue values from outside the Arabian Plate, model inputs and log-method calibrations were left out.
- Checks run: links to strat_units, basins_petroleum (fields) and references; every number in value found in its paper's text; page checked for each statement.

### Fixes
- A deep-gas Unayzah value from a paper set aside earlier as technique-only (azimuthal VSP imaging) was dropped, so the table uses only the cited papers.

## palaeomagnetism

- Rows: see README. Source: REF172 (Mahatta Humaid Group, Al-Huqf, Oman), the one cited paper with palaeomagnetic results from the Arabian Plate.
- Rows hold the paper's mean directions and its poles; the per-sample directions of Table 1 were not copied. Poles recomputed in the paper from earlier published data are marked medium confidence and interpreted.
- Checks run: links to strat_units and references; values read against Table 1 (p. 75) and the text (p. 79, 84, 88).

## Back-pass on cited papers without records (2026-12-23)
- sequence_stratigraphy: Haima MFIs (REF137), Jurassic Haq-type sequence assignments (REF066, cited), Natih sequences 1-8 (REF045). Read back to the page; "ZB4.7" kept as printed.
- fossils: microproblematica of Saudi subsurface carbonates (REF223, plate captions p. 62-74).
- geochemistry: Natih δ13C, δ18O and TOC (REF232); core OS-23 isotope averages (REF253, Table 1); Jurassic TOC thresholds (REF264).
- reservoir_properties: Arab Formation microporosity (REF084); Minjur porosity, permeability and net-to-gross (REF216); Arab D pore systems, Ghawar (REF167).
- Review clean; name check flags only wording.
- Second back-pass batch: Ghawar Arab-D core-plug averages (REF047, Table 2) and dolomite statistics and isotopes (REF102, Table 1); Wajid heavy-mineral percentages (REF156, Table 3, read by column position, each row summing to 100 within 0.3); Oman fluid-inclusion temperatures (REF169); Jordan ichnogenera (REF243); Permian orbital sequence boundaries (REF147); Saiq/Mahil proposal (REF233), MEL horizon (REF188), Sudair cycle hierarchy (REF265), Natih sequences I-III (REF123), pre-Unayzah unconformity (REF154); structures from REF229, REF113, REF090, REF060, REF054 and REF089. REF113 reads the Maradi Fault Zone as right-lateral where STR109 has it sinistral; both are kept.

## Country codes (2026-12-23)
- 20 rows hold several countries joined by ";" where the source names them: a regional surface, zone or deposit. The viewer's country filter and count table now count such a row under each named country (it compared the whole string before). The review link check already splits on ";". README updated.
- Rows with country "not known" were checked against their papers. Seven now carry the country their paper states: GCH0081 (Lekhwair-7 well, Oman, p. 467), PS028 (68 locations in Saudi Arabia, Oman, the UAE and Yemen, p. 339), MIN133 (Jordan, Saudi Arabia, Iraq, Syria, p. 73-78), STR073 (Jabal Sumeini, northern Oman, p. 119), STR101 (Saih Hatat and Ghaba in north Oman; the Tabas part is off the plate), STR125 (Syrian Arc, western Jordan to southeastern Syria, p. 81), STR126 (Ga'ara, western Iraq, p. 78).
- The 409 left are mostly Arabian Plate-wide sequence charts (346), Neutral Zone fields shared by Kuwait and Saudi Arabia, USGS provinces whose countries the source does not give, Zagros formations that REF038 does not place, and border structures whose papers do not say which side.

## Status after the row-by-row source reading, 2026-12-24

Rows with no single country (country_code not known; 409 rows) were read the same way, one by one, against the page, table or figure each cites. Each fix is a row of change_log.csv.

Fixes in this reading for these rows (3):

| Change | Table | Record | Action | Fix and source |
|---|---|---|---|---|
| CL541 | regional_stratigraphy | RS347;RS348;RS349;RS350;RS351;RS352 | fixed | Chalki Volcanics moved to share position 2 with the Pirispiki Red Beds (REF071 p. 237 says they may be part of it); later units renumbered |
| CL543 | regional_stratigraphy | RS191;RS192;RS193;RS194;RS195;RS196;RS197;RS198;RS199;RS200 | fixed | Kohlan placed below Shuqra (REF081 p. 21: Shuqra conformably overlies the Kohlan); later positions moved up by one; stale abstract wording removed |
| CL556 | regional_stratigraphy | RS276;RS277;RS278;RS279;RS280;RS281;RS282;RS283;RS284;RS285;RS286;RS287;RS288;RS289 | fixed | order: REF174 p. 168 puts the Hisyan Member above the 'Atash Member; positions from the Hisyan up moved by one |
