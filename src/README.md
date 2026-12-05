Loan EMI Calculator

A React web component to calculate Monthly EMI and Total Interest with input validation.

-- Inputs & Validation
- Loan Amount (₹): must be greater than 0
- Annual Interest Rate (% p.a.): must be between 0 and 100
- Tenure (Months): must be a positive whole number

-- Output
- Monthly EMI (₹)
- Total Interest (₹)

## Formula
- `r = annualRate / 12 / 100`
- `n = tenure in months`
- `EMI = (P * r * (1 + r)^n) / ((1 + r)^n - 1)`
- `Total Interest = (EMI * n) - P`
