# Arabia geology database: Arabian Plate countries (draft)

Status: draft. Every record has record_status = draft until you review it.

## Conventions

- One CSV per table, UTF-8, first row is the header. IDs are fixed text keys (e.g. SU001) so the tables load into PostgreSQL unchanged.
- country_code is the ISO alpha-3 code from lu_countries; a record that its source states for several countries (a regional surface or zone) holds several codes joined by ";" (20 rows: biozones 5, fossils 1, minerals 1, petroleum_systems 1, sequence_stratigraphy 11, structures 1), and "not known" where the source gives no country. Most "not known" rows are Arabian Plate-wide sequence charts, which belong to no single country. Coordinates are WGS84 latitude/longitude in decimal degrees; outlines and points are also given as WKT in geometry_wkt.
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
| lu_lithology.csv | 17 | Rock terms used in the records, with the source that uses each term. |
| lu_unit_ranks.csv | 9 | Rank vocabulary for strat_units.unit_rank (supergroup to bed). |
| lu_commodities.csv | 30 | Commodity vocabulary for minerals and basins_petroleum. |
| references.csv | 263 | Every source: citation, year, type, URL, DOI, licence, access and file_name. Only full-text articles, books and official government documents are kept (abstract-only sources were removed on 2026-12-23). GeoArabia papers (REF042 to REF267) come from the user's own copies; their PDFs are kept in the project folder under references/geoarabia/ and are not in this public repository. REF268 is an open repository copy of a 2023 journal paper on Bahrain. |
| regions.csv | 60 | Areas that a stratigraphic succession or study belongs to. |
| map_units.csv | 33 | Legend units of the USGS 1:2,000,000 Arabian Peninsula map (OFR 97-470B). geometry_wkt is for polygon outlines and is empty so far (see below). |
| strat_units.csv | 476 | Formations, members, groups and series of each country, from the sources in references.csv with age as stated, derived ICS period(s), lithology_id and strat_site_unit_id (the unit ID on the stratigraphic columns site). |
| regional_stratigraphy.csv | 365 | Each region's units in order: region_id + unit_id + position (1 = oldest). |
| correlation.csv | 81 | Units that a source calls equivalent to a unit in strat_units; equivalent_unit_id is filled when the equivalent is also in strat_units. |
| terranes.csv | 16 | Arabian Shield terranes, provinces, island arcs and gneiss domains with ages as stated. |
| structures.csv | 141 | Sutures, faults, grabens, folds and anticlines, salt domes, buried crater structures and other structural features. |
| igneous_metamorphic.csv | 35 | Ophiolites, harrats (Cenozoic volcanic fields), volcanic map units and other igneous and metamorphic bodies (batholiths, gneiss domes, intrusive suites). |
| geochronology.csv | 77 | Dated samples, units and events. Samples with source coordinates carry UTM as printed plus converted latitude/longitude. linked_feature_id points to terranes, structures or igneous_metamorphic. |
| basins_petroleum.csv | 252 | USGS geologic provinces (province_code) and oil and gas fields. |
| minerals.csv | 133 | Mines and deposits with commodity, operator and administrative region. |
| groundwater.csv | 13 | Aquifers and aquitards, linked to strat_units where the unit is in the database. |
| geohazards.csv | 4 | Volcanic eruptions and unrest, earthquakes, and karst and sinkholes. |
| geosites.csv | 81 | Type and reference sections, measured sections, outcrops and reference wells that a source singles out, with the coordinates the source prints (blank where it prints none). |
| petroleum_systems.csv | 28 | USGS total petroleum systems: code, source rock, reservoir, seal, trap type, generation timing and charged fields, with links to strat_units, basins_petroleum (province and fields). |
| sequence_stratigraphy.csv | 660 | Sequences, sequence boundaries and maximum flooding surfaces (MFS) from the papers, with the naming scheme, stated age, model age in Ma where given, host unit and value_type (stated, interpreted, tentative or model age). |
| biozones.csv | 144 | Biozones and palynozones (zone, fossil group, stated age, host unit). |
| fossils.csv | 249 | Fossil taxa described from Arabian units, with taxon status (new species or genus, described, recorded). |
| geochemistry.csv | 168 | Organic and isotope geochemistry values (TOC, HI, Tmax, vitrinite reflectance, carbon, oxygen and strontium isotopes and others) with material, statistic and method. |
| reservoir_properties.csv | 105 | Reservoir porosity, permeability and similar properties by field and unit. |
| palaeomagnetism.csv | 5 | Palaeomagnetic directions, poles and palaeolatitudes by unit. |
| name_variants.csv | 57 | Other spellings of a record's name found in the sources. |
| change_log.csv | 594 | One row per change to the tables. |

## How tables link

- strat_units.parent_unit_id → strat_units (member to formation); strat_units.lithology_id → lu_lithology; strat_units.ics_period → lu_ics_timescale (several IDs separated by ;).
- regional_stratigraphy.region_id → regions; regional_stratigraphy.unit_id and correlation.unit_id → strat_units.
- geochronology.linked_feature_id and geohazards.linked_feature_id → terranes, structures or igneous_metamorphic.
- minerals.commodity_id and basins_petroleum.commodity_ids → lu_commodities.
- petroleum_systems.basin_id → basins_petroleum (province); source_unit_ids, reservoir_unit_ids, seal_unit_ids → strat_units; charged_field_ids → basins_petroleum (fields). Several IDs are separated by ;.
- sequence_stratigraphy.unit_id → strat_units; region_id → regions.
- biozones.unit_id → strat_units; region_id → regions.
- fossils.unit_id → strat_units.
- geochemistry.unit_id → strat_units; field_id → basins_petroleum (fields).
- reservoir_properties.unit_id → strat_units; field_id → basins_petroleum (fields).
- palaeomagnetism.unit_id → strat_units.
- name_variants.record_id → the record in name_variants.table_name. Every ref_id → references.

## How records were checked

Each source was read online, then read a second time against each value entered. Where the two reads or parts of the source disagree, the record says so in notes and has medium confidence.

On 2026-12-23 and 2026-12-24 every row that cites a source (3,286 rows from 252 sources, lookup tables included) was read again, one by one, against the page, table or figure it cites: GeoArabia papers from the project copies, and the USGS, UN, ICS and other open sources through their web copies. The reading checked the unit, age, value, unit of measure, country, locality and whether a value is stated or cited. Each fix is a row of change_log.csv with the source and page. checked_on gives the date each row was read. Where a paper gives two ages or values for the same thing (for example a summary and its text), both are kept in the record. Three web copies end before some cited pages (PP 560-D after p. D21, PP 560-C before p. C31, PP 560-G at p. G21); the review reports name them.

## Not yet in the pilot

- Map outlines and open PDFs: downloads from pubs.usgs.gov, sciencebase.gov and stratigraphy.org are blocked in this workspace, so geometry_wkt is empty for map units, provinces, terranes and regions; structures have a point only for the five buried crater structures whose coordinates a paper prints. GeoArabia PDFs are kept outside the repository (publisher's copyright).
- Points: coordinates are only those printed in a source: the 11 northern Harrat Rahat 36Cl samples, 68 of the 81 geosites and the five buried crater structures. Minerals, fields and hazards have no coordinates. Traverses are given by their first point, with the rest in notes.
- strat_site_unit_id: not filled; the stratigraphic columns site's unit IDs were not available to this build.
- Regional splits of Saudi Arabia: only the areas that a paper names (such as the central Saudi outcrop belts and the southern Wajid outcrop belt); no paper read gives a complete central and northern split.

## Reviews

- review/review_<country>.md: review of each country's records, with each fix.

## Other files

- review_sheet.xlsx: one sheet per table, every record with its full source citation, plus reviewer_ok and reviewer_comment columns.
- map_preview.html: open in a browser; filter by layer and country (needs internet for the base map).
