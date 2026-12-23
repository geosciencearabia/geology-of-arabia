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
