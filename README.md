# ASEF AI Evaluation Lab

A bilingual practice project for comparing Arabic and English answers against a supplied reference. The reviewer chooses the ratings and explains the decision. The app calculates totals and exports a plain-text report.

[Read the three worked examples](examples.md)

## A small detail that changes the decision

In the Arabic announcement, “حتى الظهر” preserves the noon closing time. The alternative adds “لأول ٢٠ شخصًا فقط” even though the source gives no attendance limit. The invented condition changes who appears eligible for free entry.

| Practice case | A | B | Preferred |
|---|---:|---:|---|
| Arabic announcement | 100 | 50 | A |
| English summary | 40 | 100 | B |
| Translation | 100 | 40 | A |

## Try a review

Download and open index.html in a browser. Choose a sample or select تقييم جديد for a blank case. Rate both responses, explain each judgment in English and write a revision. Export before switching cases. No external services or account required.

## Rubric

Use 0 for failure, 1 for partial success and 2 for full success. Each contribution is the weight multiplied by the rating and divided by two.

| Criterion | Weight | Question |
|---|---:|---|
| Accuracy | 40 | Are the requested details and calculations correct? |
| Grounding | 30 | Does the answer avoid inventing context or conditions? |
| Instructions | 20 | Does it meet the requested form and scope? |
| Clarity | 10 | Can the reader understand it easily? |

A single issue can affect multiple criteria. For example, the invented attendance cap introduces unsupported context and changes the stated price condition. The hours remain correct, so accuracy gets partial credit.

## Scope and checks

This AI-assisted personal project uses synthetic examples. The ratings illustrate the rubric and do not represent paid client work. The tool does not verify external facts or grade answers automatically.

Run `node test.js` to check scoring or `node test.js --examples` to rebuild the worked examples.
