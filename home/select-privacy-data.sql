-- Data preparation only. Run in DuckDB with Privacy-Bench as /pack.
create temp table d as
select language, document_type, generated_text, pii_spans::json as spans,
       sha256(generated_text) as h, json_array_length(pii_spans)=0 as no_spans
from '/pack/source/gretel-test.parquet'
where language in ('English','Spanish') and length(trim(generated_text)) > 150
qualify row_number() over (partition by generated_text order by level_0)=1;
create temp table invalid as
with s as (
 select h, generated_text, (j.value->>'start')::int as a, (j.value->>'end')::int as b
 from d, json_each(spans) j
), t as (
 select *,max(b) over(partition by h order by a,b rows between unbounded preceding and 1 preceding) as prev from s
)
select distinct h from t where a is null or b is null or a < 0 or b > length(generated_text)
 or b <= a or a < prev or trim(substr(generated_text,a+1,b-a)) != substr(generated_text,a+1,b-a);
create temp table picks as
with ranked as (
 select *,row_number() over(partition by language,no_spans,document_type order by h) as n
 from d where h not in(select h from invalid)
), nums as (
 select *,row_number() over (partition by language,no_spans order by n,h) as r from ranked
)
select case when r%2=0 then 'holdout' else 'practice' end as part,
 left(h,16) as id, language,document_type,generated_text as body, spans
from nums where r<=if(no_spans,20,80);
select part,language,count(*),count(distinct document_type),sum(json_array_length(spans)),countif(json_array_length(spans)=0) from picks group by all;
select count(distinct id),count(distinct document_type) from picks;
select count(distinct j.value->>'label') as types,countif((j.value->>'start')::int<0 or (j.value->>'end')::int>length(body) or (j.value->>'end')::int<=(j.value->>'start')::int) as invalid from picks,json_each(spans) j;
copy (select id,language,body as text from picks where part='practice' order by id) to '/pack/input/practice.jsonl' (format json);
copy (select id,language,body as text from picks where part='holdout' order by id) to '/pack/input/holdout.jsonl' (format json);
copy (select id,document_type,spans from picks where part='practice' order by id) to '/pack/labels/practice.jsonl' (format json);
copy (select id,document_type,spans from picks where part='holdout' order by id) to '/pack/labels/holdout.jsonl' (format json);
