// Arabia geology database viewer. Reads the CSV tables in arabia-geology-db/ at load.
var DB="arabia-geology-db/";
var TABLES=["strat_units","regional_stratigraphy","regions","correlation","name_variants","map_units","terranes","structures","igneous_metamorphic","geochronology","basins_petroleum","petroleum_systems","sequence_stratigraphy","biozones","fossils","geochemistry","reservoir_properties","palaeomagnetism","minerals","groundwater","geohazards","geosites","references","lu_countries","lu_ics_timescale","lu_lithology","lu_unit_ranks","lu_commodities","change_log"];
var LOOKUP={references:1,lu_countries:1,lu_ics_timescale:1,lu_lithology:1,lu_unit_ranks:1,lu_commodities:1,change_log:1};
function parseCSV(t){var rows=[],row=[],f="",q=false,i=0,c;if(t.charCodeAt(0)===0xFEFF)t=t.slice(1);
 for(;i<t.length;i++){c=t[i];
  if(q){if(c==='"'){if(t[i+1]==='"'){f+='"';i++}else q=false}else f+=c}
  else if(c==='"')q=true;else if(c===','){row.push(f);f=""}
  else if(c==='\n'||c==='\r'){if(c==='\r'&&t[i+1]==='\n')i++;row.push(f);f="";rows.push(row);row=[]}
  else f+=c}
 if(f!==""||row.length){row.push(f);rows.push(row)}
 rows=rows.filter(function(r){return !(r.length===1&&r[0]==="")});
 var h=rows.shift()||[];return {head:h,rows:rows.map(function(r){var o={};h.forEach(function(k,j){o[k]=r[j]===undefined?"":r[j]});return o})}}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function safeUrl(u){u=String(u||"").trim();return /^https?:\/\/[^\s"<>]+$/i.test(u)?u:""}
function loadAll(names){return Promise.all(names.map(function(n){return fetch(DB+n+".csv",{cache:"no-cache"}).then(function(r){if(!r.ok)throw new Error(n+".csv: HTTP "+r.status);return r.text()}).then(function(t){var p=parseCSV(t);p.name=n;return p})})).then(function(a){var o={};a.forEach(function(p){o[p.name]=p});return o})}
function statusBadge(s){s=String(s||"");if(s==="draft")return '<span class="draft">Draft</span>';if(s==="reviewed")return '<span class="reviewed">Reviewed</span>';return esc(s)}
function idCol(h){return h[0]}
// country of a row: its own country_code, or through a linked record
function buildCountryIndex(D){var idc={};
 TABLES.forEach(function(n){var p=D[n];if(!p||p.head.indexOf("country_code")<0)return;var k=idCol(p.head);p.rows.forEach(function(r){idc[r[k]]=r.country_code})});
 return idc}
function rowCountry(n,r,D,idc){
 if("country_code" in r)return r.country_code;
 if(n==="regional_stratigraphy")return idc[r.region_id]||"";
 if(n==="correlation")return idc[r.unit_id]||"";
 if(n==="name_variants")return idc[r.record_id]||"";
 return null}
