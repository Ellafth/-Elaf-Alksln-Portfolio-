# Decision Support System — Data Analysis in Excel

An Excel workbook that takes a wine-quality dataset through cleaning, statistics and hypothesis testing, with a dashboard that presents the results.

## Data

1,599 records and 12 physicochemical variables (acidity, sugar, chlorides, sulfur dioxide, density, pH, sulphates, alcohol) plus a quality score.

## Data-cleaning pipeline

| Stage | Records |
|---|---|
| Original data | 1,599 |
| After missing-value check | 1,599 |
| After removing duplicates | 1,359 |
| After removing outliers (IQR) | 552 |
| After noise handling | 552 |

## Analysis

- Descriptive statistics for all variables: mean, median, mode, variance, standard deviation, skewness and kurtosis.
- Hypothesis: the higher the alcohol content, the better the wine quality.
- Linear regression results: correlation 0.48, R² 0.23, slope +0.62 quality per extra unit of alcohol.
- Conclusion: a moderate, statistically significant positive correlation supports the hypothesis, but alcohol alone does not explain quality completely.

## Sheets in `Decision-Support-Analysis.xlsx`

`Source`, `NoMissingData`, `NoDuplicateData`, `OutliersFormulas`, `NoOutliers`, `NoOutliers2`, `NoNoise`, `Central&Spread`, `Hypothesis`, `Testing`, and the dashboard sheets `Sheet11` and `Sheet12`.

## Tools

Excel (formulas, pivot tables, charts).
