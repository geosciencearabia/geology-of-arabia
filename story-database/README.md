# Story database: geology of the Arabian Plate

Made for documentary videos. It is separate from the finished geology database (geology-of-arabia, commit 8f5951f), which was only read.

## Folders

- `shared/`: references, citations, lookup lists, countries, and the events, facts, visuals and geology rows that belong to more than one country (scope ARB).
- `countries/<ISO code>/story/` and `countries/<ISO code>/geology/`: the tables of one country, with link tables in `links/`.
- `review/`: one review report per country, and the Arabic text for the team to check.

## Tables

| Table | Holds | Columns |
|---|---|---|
| citations | Every source of every row; one row can have many | citation_id, table_name, country_code, record_id, ref_id, source_location, relation_id, value_as_printed, covers_en, basis_id, main_citation |
| events | Geological events, used by both the story and the geology tables | event_id, title_en, title_ar, event_type_id, start_ma, end_ma, age_text, age_basis_id, summary_en, cause_en, result_en, certainty_id, ref_id, source_location, notes |
| timeline | Order of the events in one country, oldest first, with the local rock or place | country_code, event_id, story_order, local_expression_en, ref_id, source_location |
| event_relations | How one event leads to another | event_id, relation_id, related_event_id |
| places | Places to show, with coordinates where a source prints them | place_id, name_en, name_ar, place_type_id, latitude, longitude, coordinate_basis_id, coordinate_ref_id, what_to_see_en, ref_id, source_location, legacy_geosite_id, notes |
| evidence | What shows that an event happened | evidence_id, description_en, evidence_type_id, value_number, value_number_to, value_unit, value_text, method, place_id, ref_id, source_location, notes |
| story_facts | Short facts in English and Arabic for narration | fact_id, fact_en, fact_ar, fact_kind_id, credit_id, original_source, ref_id, source_location, notes |
| visuals | Maps, diagrams, photos and scenes to film, with credit and permission | visual_id, visual_type_id, title_en, shows_en, credit_line, licence, permission_id, url, ref_id, source_location |
| stories | One story per country | story_id, country_code, title_en, title_ar, about_en |
| story_chapters | Chapters of the story | chapter_id, story_id, chapter_order, title_en, title_ar, about_en |
| story_scenes | Scenes of each chapter | scene_id, chapter_id, scene_order, title_en, shows_en |
| geological_maps | Published geological maps | map_id, title_en, scale_denominator, year, publisher, covers_en, format_en, url, ref_id, source_location, notes |
| structures | Faults, folds, basins and arches; outline in WKT where a digital source gives it | structure_id, name_en, name_ar, structure_type_id, type_as_printed, description_en, length_km, slip_rate_mm_yr, slip_rate_min_mm_yr, slip_rate_max_mm_yr, latitude, longitude, coordinate_basis_id, coordinate_ref_id, outline_wkt, outline_ref_id, ref_id, source_location, legacy_id, notes |
| basement_volcanic | Shield, ophiolites and volcanic rocks | feature_id, name_en, name_ar, feature_type_id, type_as_printed, description_en, age_text, start_ma, end_ma, latitude, longitude, coordinate_basis_id, coordinate_ref_id, ref_id, source_location, legacy_id, notes |
| minerals | Mineral sites | mineral_id, name_en, name_ar, commodity_as_printed, description_en, operator_as_printed, admin_region, ref_id, source_location, legacy_id, notes |
| oil_gas | Fields, reservoirs, source rocks and petroleum systems | oil_gas_id, name_en, name_ar, feature_type_id, type_as_printed, description_en, discovery_year, ref_id, source_location, legacy_id, notes |
| groundwater | Aquifers | aquifer_id, name_en, name_ar, aquifer_type_id, description_en, salinity_text, thickness_text, ref_id, source_location, legacy_id, notes |
| hazards | Earthquakes, eruptions, sinkholes and other hazards | hazard_id, name_en, name_ar, hazard_type_id, date_text, year_ce, magnitude, magnitude_type, description_en, latitude, longitude, coordinate_basis_id, coordinate_ref_id, ref_id, source_location, legacy_id, notes |
| geophysics | Surveys and what they show | geophysics_id, title_en, geophysics_type_id, method_en, result_en, value_number, value_number_to, value_unit, area_en, ref_id, source_location |

Link tables hold two IDs per row, one pair to a line:

- aquifer_units: aquifer_id, unit_id
- event_basement_volcanic: feature_id, event_id
- event_geophysics: geophysics_id, event_id
- event_groundwater: aquifer_id, event_id
- event_hazards: hazard_id, event_id
- event_oil_gas: oil_gas_id, event_id
- event_structures: structure_id, event_id
- event_units: event_id, unit_id
- evidence_events: evidence_id, event_id
- fact_events: fact_id, event_id
- mineral_commodities: mineral_id, commodity_id
- oil_gas_commodities: oil_gas_id, commodity_id
- oil_gas_units: oil_gas_id, unit_id, role
- place_events: place_id, event_id
- scene_events: scene_id, event_id
- scene_facts: scene_id, fact_id
- scene_places: scene_id, place_id
- scene_visuals: scene_id, visual_id
- structure_countries: structure_id, country_code
- visual_events: visual_id, event_id

## Rules used in the tables

- The first column of a table is its fixed ID. The country code is part of the ID; ARB means shared.
- Every row has `ref_id` (in `shared/references.csv`) and `source_location` (page, figure or section). This is its main citation. The 27 visuals that the team will film have none.
- All citations of a row, the main one included, are in `shared/citations.csv`. Join on `table_name` and `record_id`; for `timeline`, `record_id` is the event ID and `country_code` is needed too.
- `relation_id` is SUPPORTS or GIVES_DIFFERENT_VALUE. When sources disagree, the row keeps the value of its main citation, and `value_as_printed` holds the other value.
- `covers_en` says which part of the row the source covers. `basis_id` says whether the paper gives its own result or repeats earlier work.
- Only full-text papers, books and official government documents are cited, on a page of the text. Abstracts and theses are not used. "(body)" after a page number means the text on that page, not the abstract printed on it.
- A text cell with no value says "not known". A number cell with no value is empty, so the column stays numeric.
- Number columns hold numbers only. The value as printed is in the text column beside it (`age_text`, `value_text`, `salinity_text`).
- Ages are in millions of years (Ma). `age_basis_id` says whether the numbers are printed in the source or come from the ICS chart (v2024/12) for the stage named.
- `certainty_id` separates what is well established from what is likely or debated.
- `credit_id` and `original_source` show when a source reports the work of others.
- Coordinates are WGS84. `coordinate_basis_id` says where the point comes from; a town centre is marked as such.
- `unit_id` links to `strat_units.csv` in the finished geology database; the units in use are listed in `shared/strat_unit_links.csv`.
- A `legacy_id` marks a row carried over from the finished database.
- `event_relations.csv` holds links made for the story; they are not statements taken from one source.
- Mines and oil and gas features have no coordinates, because the sources read do not print them. Their points, and most outlines of basins and terranes, need digital map files.
- Active fault lines, their slip rates and outlines come from the GEM active fault dataset; the lines are not named there.
- Points were checked against the Natural Earth 1:10 million country outlines (public domain).

## Loading into PostgreSQL later

Files are UTF-8 with a header line. Load `shared/references.csv`, `countries.csv` and `lookups/` first, then the main tables (append the shared file and the 13 country files of the same name into one table), then `shared/citations.csv` and the link tables. Empty number cells load as NULL.
