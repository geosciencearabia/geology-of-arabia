# Arabia geology database: Saudi Arabia and the Arabian Shield (pilot), Yemen

Status: draft. Every record has record_status = draft until you review it.

## Conventions

- One CSV per table, UTF-8, first row is the header. IDs are fixed text keys (e.g. SU001) so the tables load into PostgreSQL unchanged.
- country_code is the ISO alpha-3 code from lu_countries. Coordinates are WGS84 latitude/longitude in decimal degrees; outlines and points are also given as WKT in geometry_wkt.
- Text that the source does not give is written 'not known'; a field that does not apply to the record (e.g. rock type of an orogeny) is 'not applicable'. An empty number or geometry cell means not known; an empty link-ID column means no link.
- Apostrophes in names are written as straight ' even where the source prints a curly one.
- name_ar / *_ar columns are filled only where a source gives the Arabic name (so far only lu_countries).
- Ages are copied as the source states them (age_as_stated, age_value). ics_period in strat_units is derived from the stated age.

## Record control columns (in every data table)

- ref_id: links to references.csv. ref_location: page, table, figure, legend or abstract in that source.
- record_status: draft or reviewed. confidence: high = read twice and both reads agree, and the source is consistent; medium = the source itself is inconsistent, or gives two values (explained in notes); vocabulary = lookup terms not taken from a source.
- checked_against_source and checked_on: the second read of the source, and its date.
- notes: inconsistencies in the source and anything left out.

## Tables

| Table | Records | What it holds |
|---|---|---|
| lu_countries.csv | 13 | The 13 Arabian Plate countries: ISO alpha-3 code (used as country_code everywhere), UN M49 code, English and Arabic names as the UN lists them, and fully/partly on the plate (from the project working list). |
| lu_ics_timescale.csv | 43 | ICS chart v 2024/12: eons, eras, periods and epochs with base age (Ma), uncertainty (Ma) and an approximate flag (~). parent_ics_id builds the hierarchy. |
| lu_lithology.csv | 14 | Rock terms used in the records, with the source that uses each term. |
| lu_unit_ranks.csv | 9 | Rank vocabulary for strat_units.unit_rank (supergroup to bed). |
| lu_commodities.csv | 12 | Commodity vocabulary for minerals and basins_petroleum. |
| references.csv | 17 | Every source: citation, year, type, URL, DOI, licence, access (open access, abstract only, paywalled) and file_name of the downloaded PDF in references/. |
| regions.csv | 5 | Areas that a stratigraphic succession or study belongs to. |
| map_units.csv | 33 | Legend units of the USGS 1:2,000,000 Arabian Peninsula map (OFR 97-470B). geometry_wkt holds polygon outlines. |
| strat_units.csv | 57 | Formations, members, groups and series of Saudi Arabia (PP 560-D; Qalibah, Qusaiba and Unayzah from Bulletin 2202-H) and Yemen (PP 560-B, PP 560-C, Bulletin 2202-G, Fact Sheet 2025-3047) with age as stated, derived ICS period(s), lithology_id and strat_site_unit_id (the unit ID on the stratigraphic columns site). |
| regional_stratigraphy.csv | 43 | Each region's units in order: region_id + unit_id + position (1 = oldest). |
| correlation.csv | 8 | Units that a source calls equivalent to a unit in strat_units; equivalent_unit_id is filled when the equivalent is also in strat_units. |
| terranes.csv | 9 | Arabian Shield terranes, provinces, island arcs and gneiss domains with ages as stated. |
| structures.csv | 10 | Sutures, fault zones and fault systems. |
| igneous_metamorphic.csv | 20 | Ophiolites, harrats (Cenozoic volcanic fields) and volcanic map units. |
| geochronology.csv | 23 | Dated samples, units and events. Samples with source coordinates carry UTM as printed plus converted latitude/longitude. linked_feature_id points to terranes, structures or igneous_metamorphic. |
| basins_petroleum.csv | 73 | USGS geologic provinces (province_code) and oil and gas fields. |
| minerals.csv | 24 | Mines and deposits with commodity, operator and administrative region. |
| groundwater.csv | 0 | Aquifers (empty in the pilot). |
| geohazards.csv | 2 | Volcanic eruptions and unrest, and later other hazards. |
| geosites.csv | 0 | Geosites (empty in the pilot). |
| petroleum_systems.csv | 4 | USGS total petroleum systems: code, source rock, reservoir, seal, trap type, generation timing and charged fields, with links to strat_units, basins_petroleum (province and fields). |
| name_variants.csv | 9 | Other spellings of a record's name found in the sources. |
| change_log.csv | 63 | One row per change to the tables. |

## How tables link

- strat_units.parent_unit_id → strat_units (member to formation); strat_units.lithology_id → lu_lithology; strat_units.ics_period → lu_ics_timescale (several IDs separated by ;).
- regional_stratigraphy.region_id → regions; regional_stratigraphy.unit_id and correlation.unit_id → strat_units.
- geochronology.linked_feature_id and geohazards.linked_feature_id → terranes, structures or igneous_metamorphic.
- minerals.commodity_id and basins_petroleum.commodity_ids → lu_commodities.
- petroleum_systems.basin_id → basins_petroleum (province); source_unit_ids, reservoir_unit_ids, seal_unit_ids → strat_units; charged_field_ids → basins_petroleum (fields). Several IDs are separated by ;.
- name_variants.record_id → the record in name_variants.table_name. Every ref_id → references.

## How records were checked

Each source was read online, then read a second time against each value entered. Where the two reads or parts of the source disagree, the record says so in notes and has medium confidence.

## Not yet in the pilot

- PDFs in references/ and map outlines: downloads from pubs.usgs.gov, sciencebase.gov and stratigraphy.org are blocked in this workspace, so the references/ folder is empty and geometry_wkt for map units, provinces, terranes and structures is empty.
- Points: only 11 records have coordinates in their source (northern Harrat Rahat 36Cl samples). The other sources give no coordinates.
- strat_site_unit_id: not filled; the stratigraphic columns site's unit IDs were not available to this build.
- groundwater and geosites: no sources added yet. Regional splits (central, northern Saudi Arabia) not yet sourced.

## Reviews

- review/review_saudi_arabia.md and review/review_yemen.md: review of each country's records, with each fix.

## Other files

- review_sheet.xlsx: one sheet per table, every record with its full source citation, plus reviewer_ok and reviewer_comment columns.
- map_preview.html: open in a browser; filter by layer and country (needs internet for the base map).
