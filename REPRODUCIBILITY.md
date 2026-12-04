# Reproducibility and research-grade release standard

The portal is designed to make important conclusions inspectable and revisable. A polished interface is not evidence of a correct result.

## The claim-to-result chain

Every material result should be traceable through this chain:

`question → source → extracted evidence → transformation → assumptions → result → limitation → review`

If one link is missing, the result must be labelled incomplete or exploratory.

## Minimum release record

For a new dataset, model, or published conclusion, preserve:

- a stable source URL or document identifier;
- publisher, publication date, access date, geography, units, and time period;
- the exact fields, table, page, or section used;
- code or formulas for transformations;
- assumptions, exclusions, and sensitivity to plausible alternatives;
- a plain-language limitation and a proposed falsification or verification test;
- reviewer, review date, and change history.

## Quantitative work

Report ranges and sensitivity where a point estimate would imply false precision. Never present a scenario, benchmark, or model output as an appraisal, forecast guarantee, official statistic, or permission. Keep monetary units explicit and identify the price date.

## Re-running locally

```bash
npm install
npm run lint
npm run validate:seo
npm run validate:research
npm run build
```

External APIs, feeds, and government sources can change. A reproducible release records the retrieval date and preserves enough context for an independent reader to detect that change.
