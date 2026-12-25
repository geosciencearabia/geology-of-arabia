# Review: Shared events and rows

Date: 2026-12-25

## Numbers

| | Before | Now |
|---|---|---|
| Rows | 263 | 263 |
| Citations | 263 | 404 |
| Sources in use | 26 | 86 |

- Rows with two or more sources: 59
- Rows with one source: 204, of which 138 are fault lines of the GEM dataset
- Citations that give a different value: 30

## What was checked

- Every row was read again beside its source, and each citation was placed on a page of the full text. No citation rests on an abstract.
- The words found on the cited page are kept with the team, not in this repository, because they quote the papers.
- Links, IDs, duplicate rows and citations, list values, number columns and the order of ages: no errors left.
- Ages converted from a stage name: compared with the ICS chart v2024/12.
- Points: inside the country, and equal to the coordinates printed in the source where it prints them.
- Active-fault lines come straight from the GEM dataset. Their numbers and position were checked; they were not read one by one against the dataset.

## Rows changed

- **EV-ARB-25** (events), S-GILL2021, Introduction; Geological Setting
  - notes: Bosworth (2015, p. 65) gives about 19-18 Ma for the start of spreading at the Sheba Ridge. → Bosworth (2015, p. 64) gives about 19-18 Ma for the start of spreading at the Sheba Ridge. Reason: page corrected
- **EV-ARB-27** (events), S-AUGU2021, Extent and age of seafloor spreading
  - notes: Bosworth (2015, p. 65) gives about 5 Ma for the start of spreading in the southern Red Sea. → Bosworth (2015, p. 61) gives about 5 Ma for the start of spreading in the southern Red Sea. Reason: page corrected
  - age_text: 13 Ma to today → at least 12-13 Ma to today. Reason: age as printed in the text of the paper, not its abstract
- **SF-ARB-08** (story_facts), S-AUGU2021, Extent and age of seafloor spreading
  - fact_en: One study finds that sea-floor spreading began along the whole Red Sea 13 million years ago. → One study finds that sea-floor spreading began along the whole Red Sea at least 12 to 13 million years ago. Reason: figure from the text of the paper, not its abstract
  - fact_ar: تخلص إحدى الدراسات إلى أن توسع قاع البحر بدأ على امتداد البحر الأحمر كله قبل 13 مليون سنة. → تخلص إحدى الدراسات إلى أن توسع قاع البحر بدأ على امتداد البحر الأحمر كله قبل ما لا يقل عن 12 إلى 13 مليون سنة. Reason: follows the English
- **EV-ARB-02** (events), REF258, p. 17-18, 21 (body text)
  - notes: Al-Husseini (2000, REF099, p. 527) gave about 250 to 300 km for the whole fault system between about 570 and 530 Ma. → (empty). Reason: the Al-Husseini (2000) value now has its own citation, p. 539
- **EV-ARB-04** (events), REF108, p. 415-418
  - end_ma: 470 → 471.3. Reason: stage limit set to the ICS chart v2024/12, the edition used in the finished database
- **EV-ARB-09** (events), REF108, p. 427
  - start_ma: 372 → 382.31. Reason: stage limit set to the ICS chart v2024/12, the edition used in the finished database
  - end_ma: 315 → 323.4. Reason: stage limit set to the ICS chart v2024/12, the edition used in the finished database
- **EV-ARB-10** (events), REF224, p. 102, 104-105
  - start_ma: 315.2 → 323.4. Reason: stage limit set to the ICS chart v2024/12, the edition used in the finished database
  - end_ma: 293.52 → 290.1. Reason: the source dates the Unayzah B beds latest Asselian to Sakmarian (REF224 p. 102)
- **EV-ARB-12** (events), REF131, p. 127
  - start_ma: 264 → 264.28. Reason: stage limit set to the ICS chart v2024/12, the edition used in the finished database
  - end_ma: 249 → 246.7. Reason: stage limit set to the ICS chart v2024/12, the edition used in the finished database
  - age_text: Late Permian to Early Triassic (Khuff Formation) → late Middle Permian to Early Triassic (Khuff Formation). Reason: the lowest member is tentatively Capitanian (REF131 p. 127)
- **EV-ARB-14** (events), REF109, p. 451-458, 491
  - start_ma: 250 → 251.902. Reason: stage limit set to the ICS chart v2024/12, the edition used in the finished database

## Main citation changed

| Row | What changed | Before | Now |
|---|---|---|---|
| EV-ARB-02 | page | REF258, p. 17 | REF258, p. 17-18, 21 (body text) |
| EV-ARB-03 | page | REF099, p. 527, 537 | REF099, p. 527 (body), 537, 539 |
| EV-ARB-10 | page | REF224, p. 97 | REF224, p. 102, 104-105 |
| EV-ARB-12 | page | REF131, p. 77 | REF131, p. 127 |
| EV-ARB-13 | source | REF131, p. 77 | REF178, p. 131, 138, 146, 153 |
| EV-ARB-21 | page | S-RIOU2016, p. 185, 194; plate-wide emplacement in REF109, p. 477-480 | S-RIOU2016, p. 192-195 |
| EV-ARB-22 | page | REF228, p. 67 | REF228, p. 68, 71, 82, 86, 89 |
| EV-ARB-24 | page | S-BOSW2015, p. 45, 57 | S-BOSW2015, p. 57 |
| EV-ARB-25 | page | S-GILL2021, Geological Setting; Abstract | S-GILL2021, Introduction; Geological Setting |
| EV-ARB-26 | page | S-BOSW2015, p. 45, 51, 57 | S-BOSW2015, p. 51, 57, 63, 65-66 |
| EV-ARB-27 | page | S-AUGU2021, Abstract | S-AUGU2021, Extent and age of seafloor spreading |
| EV-ARB-31 | page | S-MARK2025, Main text; Fig. 1 | S-MARK2025, Recurrent humid episodes; Biogeographical significance; Methods |
| EV-ARB-32 | page | S-LOKI2015, manuscript p. 2-3, 20 | S-LOKI2015, manuscript p. 3, 17, 19 |
| SF-ARB-05 | page | S-BOSW2015, p. 45 | S-BOSW2015, p. 57 |
| SF-ARB-08 | page | S-AUGU2021, Abstract | S-AUGU2021, Extent and age of seafloor spreading |
| SF-ARB-10 | page | S-NURI2017, p. 587 | S-NURI2017, p. 588 |
| SF-ARB-12 | page | S-RIOU2016, p. 185 | S-RIOU2016, p. 195 |
| SF-ARB-13 | page | REF228, p. 67 | REF228, p. 68 |
| SF-ARB-14 | page | REF228, p. 67 | REF228, p. 86-87, 89 |
| SF-ARB-15 | page | S-MARK2025, Main text | S-MARK2025, Recurrent humid episodes |
| SF-ARB-17 | page | REF099, p. 527 | REF099, p. 527 (body), 537, 539 |
| SR-ARB-G002 | page | REF170, p. 115, 127 | REF170, p. 127-128 |
| SR-ARB-G004 | page | REF099, p. 527 | REF099, p. 529, 531, 539 |
| SR-ARB-G005 | page | REF254, p. 165 | REF254, p. 166, 180-181 |
| SR-ARB-G006 | page | REF076, p. 401 | REF076, p. 401 (body), 411 |
| SR-ARB-G007 | page | REF228, p. 67, 81 | REF228, p. 80-81, 86 |
| MN-ARB-G001 | page | REF228, p. 67, 73-78 | REF228, p. 68, 73-78 |
| PS-ARB-G001 | page | REF074, p. 339 | REF074, p. 355 |

## References

- References before: 246. Now: 377.
- Removed because nothing rests on it any more: S-OVER1985 (only its abstract supported a row).
- S-NEHM2015 now points to the final reviewed paper; before, it pointed to the discussion version.
- REF081: author list corrected to "Joe Brannan, Gurdip Sahota, Keith D. Gerdes and Jonathan A.L. Berry"
- REF082: author list corrected to "Sa'id A. Al-Hajri, John Filatoff, Lawrence E. Wender and A. Kent Norton"
- REF108: author list corrected to "Geert Konert, Abdulkader M. Afifi, Sa'id A. Al-Hajri and Henk J. Droste"
- REF110: author list corrected to "Graham Brew, Muawia Barazangi, Ahmad Khaled Al-Maleh and Tarif Sawaf"
- REF119: author list corrected to "Mohamed I.A. Ibrahim, Hamad Al-Saad and Suzan E. Kholeif"
- REF120: author list corrected to "Jean M. Philip, Jack Roger, Denis Vaslet, Fabrizio Cecca, Silvia Gardin and Abdullah M.S. Memesh"
- REF097: author list corrected to "Mohamed I.A. Ibrahim, Hind H.A. Al-Hitmi and Suzan E. Kholeif"
- REF101: author list corrected to "Hamad Al-Ajmi, Andrew C. Brayshaw, Anthony G. Barwise and Ram S. Gaur"

## Sources that could not be read in full

They are not cited.

- Nature 303, 321 (1983), doi 10.1038/303321a0: only the abstract is open.
- Ukstins Peate and others, 2005, Bulletin of Volcanology (Yemen flood volcanism): only the abstract is open.
- Nader and others, 2003, Geologica Belgica (Lebanon): only the abstract page was served.
- Maksoud and others, 2026, Swiss Journal of Palaeontology 145 (fish beds of Lebanon): only the abstract was served.
- Alqudah, 2018 (Jordan): no open full text.
- Springer chapter s43217-021-00057-4: no open full text.
- Sreenivasan, 2026: no open full text.
- Cornell Syria papers (Barazangi and others 1993; McBride and others 1990; Alsdorf and others 1995; Litak and others 1997 and 1998; Brew and others 2003): the copies would not open.
- Alchalbi and others, GPS study of Syria (spu.edu.sy copy): would not open.
- MDPI Minerals 12, 1544: the site asks for a robot check.
- Copies at eprints.soton.ac.uk (388539), instruct.uwo.ca, horizon.documentation.ird.fr, cris.unibo.it (JQSR-D-24-00087) and boris.unibe.ch (85658): would not open.
- One USGS earthquake event page: would not open.
- Lokier and others, 2015: the journal page would not open; the accepted manuscript was read and is cited.

## Earlier review, 2026-12-24

### Rows

| Table | Rows |
|---|---|
| events | 33 |
| places | 0 |
| evidence | 0 |
| story_facts | 18 |
| visuals | 21 |
| geological_maps | 1 |
| structures | 145 |
| basement_volcanic | 0 |
| minerals | 1 |
| oil_gas | 44 |
| groundwater | 0 |
| hazards | 0 |
| geophysics | 0 |
| link rows | 71 |

### What was checked

- New rows with a source passage: 52. Each was read a second time beside its passage: 31 in saved copies of the papers, on the cited page, and 21 by opening the online source again and asking for the exact sentence and its page.
- Links, IDs, duplicates, age order, and list values: checked by the builder, no errors left.
- Points with coordinates: inside the country (Natural Earth 1:10 million outline), or marked as offshore.
- Rows with a legacy ID come from the finished geology database. They were reviewed there on 2026-12-24 and were not read again here.
- New places: names, coordinates and what can be seen were read a second time beside the source; volcano points were compared with the catalogue pages and town points with the GeoNames file they were taken from.
- Visuals that come from a publication: the figure or plate, its page where one is printed, what it shows, the credit line and the licence were read a second time beside the caption and the licence statement. The permission shown must still be confirmed with the publisher before use.
- Active-fault lines come straight from the GEM dataset and were not read one by one.

### Fixes made

- The seventeen ancient maps now name the formations shown in each caption; before, the description only repeated the title.
- Exact figure numbers were added for the plate-position drawing and the Red Sea map, and their descriptions follow the captions.
