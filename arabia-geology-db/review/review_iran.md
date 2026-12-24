# Review: Iran (Arabian Plate part)

Date: 2026-12-22. Status of all records: draft.

## What was checked

- Iran (Arabian Plate part) records added: petroleum_systems 1, references 1, strat_units 8 (9 data rows citing REF038).
- Sources: REF038 USGS Fact Sheet 2024-3048 (Zagros Fold Belt Assessment Team 2025). OFR 97-470-G (Pollastro and others 1997) was also read but gives no record. Each was read, read back against every value, and read again in the review for the values the second read did not cover.
- Links between tables: all IDs resolve.
- Duplicates: none.
- Ages against lu_ics_timescale: every age as stated maps to its ics_period; Precambrian, Infracambrian and 'not known' ages carry no ics_period.
- Coordinates: no Iran (Arabian Plate part) source read gives latitude/longitude, so no points were added.
- Required text cells: none blank.

## Result

First review run: 0 problems. The read-back of the source found 2 records whose reservoir, seal or trap wording was wider than the source, and one reference that no record used. All 3 fixes below were applied and the review re-run: 0 problems.

## Fixes

| # | Table | Record | Action | Fix and source |
|---|---|---|---|---|
| 1 | petroleum_systems | PS011 | fixed | reservoir and seal now say that the Asmari reservoirs and Gachsaran seal are stated for the Zagros Central Fold Belt AU only; trap adds the Late Cretaceous Neo-Tethys closure and limits Hormuz salt structures to the Fars AU (REF038, Zagros Central and Fars AU models) |
| 2 | strat_units | SU143 | fixed | note limits the seal role to the Zagros Central Fold Belt AU (REF038) |
| 3 | references | REF039 | removed | OFR 97-470-G read but no record cites it: it names no fields in text and does not assign fields to provinces |

## Still open

- REF038 covers the Zagros Fold Belt of Iran, Iraq, Syria and Turkey and does not say which country each formation is in, so the 8 Zagros formations carry country_code not known; the petroleum system is recorded under Iran.
- No open source read names Iranian oil or gas fields by province, so no Iran fields were added.
- No Iran structures, igneous rocks, minerals, aquifers, ages, geohazards, geosites, coordinates or Arabic names; no PDFs or outlines (downloads blocked).

## Second pass, 2026-12-23: full-text audit and GeoArabia papers

- Records added from GeoArabia papers: basins_petroleum 5, correlation 1, geosites 5, regional_stratigraphy 8, regions 3, strat_units 12 (34 rows).
- Sources: REF062 (Louis Christian, 1997); REF227 (Vladimir I. Davydov, 2013); REF237 (Afshin Zohdi, 2013); REF247 (Bijan Beiranvand, 2014); REF255 (Afshin Zohdi, 2014). Each paper's text was read and each value read back against the cited page; a script then checked that every record's name occurs on the pages it cites, and each flag was checked by hand.
- The first-pass gap (Iran units with country not known, from REF038) is partly filled: Iranian Zagros sections now give the Dalan Formation and its members, Faraghan, Zard-Kuh, Kangan, Ilam, Gurpi with the Emam Hassan Member, Jahrum and Razak formations, all with country IRN.
- The Mobarak Formation paper (REF176) was first cited and then removed: its sections are in the Alborz Mountains, outside the Arabian Plate. Logged in change_log.csv.
- The Permian laterite paper (REF180) was also removed: its sections are in northern Iran and western Karakoram, outside the Arabian Plate. Logged in change_log.csv.
- Third pass (all cited papers): the Faraghun, Finu and Genow anticline sections of the Jahrum Formation with coordinates (REF255).
- Fields added from the table of super-giant Middle East oil fields (REF062), with primary reservoir and rounded recoverable oil: Ahwaz, Marun, Gachsaran, Kuh-e Mand and Agha Jari.
- Recheck of first-pass papers: the Khush Anticline section with coordinates (REF237).
- Review re-run on the whole database: links, duplicates, ages against lu_ics_timescale, blank text cells, record control: 0 problems.
- Coordinates: none added unless the source prints them.

### Fixes

No fixes were needed after the read-back.

### Still open

- The REF038 Iran formations (Hormuz to Gachsaran) still have country not known; the new papers are not used to change another source's record.
- Dalan Formation ages differ between papers; the record keeps the Il-e Beyk age and names the others.

## Re-review, 2026-12-23
- GeoArabia-sourced rows: names and numbers checked against the papers. No number flags. The name flags are only wording, or come from REF227's text, which has no page breaks.
- Other sources: REF038 unit ages, roles and the absence of a stated country match the fact sheet (Iran); REF040 and REF041 rows were left as read on Dec 22.
- No changes needed. Review clean.

## Status after the row-by-row source reading, 2026-12-24

Every Iran row (41 rows citing 7 sources) was read again, one by one, against the page, table or figure it cites. Each fix is a row of change_log.csv.

Current records for this country (these counts replace any earlier "No ..." line above):

| Table | Records |
|---|---|
| basins_petroleum | 5 |
| biozones | 5 |
| fossils | 3 |
| geochemistry | 4 |
| geosites | 5 |
| petroleum_systems | 1 |
| regions | 3 |
| sequence_stratigraphy | 3 |
| strat_units | 12 |
| rows with coordinates | 5 |

Fixes in this reading that touch this country (2):

| Change | Table | Record | Action | Fix and source |
|---|---|---|---|---|
| CL569 | strat_units | SU213 | fixed | REF247: age as the paper states it (p. 89) and the 75.6-59.3 Ma calibration (p. 95), page added |
| CL593 | petroleum_systems | PS011 | fixed | REF038 (web fetch): the Neo-Tethys contractional traps are those of the Central Fold Belt AU |
