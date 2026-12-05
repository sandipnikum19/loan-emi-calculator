import React, { useState, useMemo } from "react";

export default function LoanEmiCalculator() {
  const [amount, setAmount] = useState("500000");
  const [rate, setRate] = useState("10.5");
  const [tenureMonths, setTenureMonths] = useState("36");

  const { error, emi, totalInterest } = useMemo(() => {
    const P = Number(amount);
    const R = Number(rate);
    const N = Number(tenureMonths);

    if (!P || P <= 0) return { error: "Enter valid amount (> 0)" };
    if (!R || R <= 0 || R > 100) return { error: "Enter valid rate (0–100%)" };
    if (!N || N <= 0 || !Number.isInteger(N))
      return { error: "Enter valid months (whole number > 0)" };

    const r = R / 12 / 100;
    const factor = Math.pow(1 + r, N);
    const monthlyEmi = (P * r * factor) / (factor - 1);
    const interest = monthlyEmi * N - P;

    return {
      error: "",
      emi: Math.round(monthlyEmi),
      totalInterest: Math.round(interest),
    };
  }, [amount, rate, tenureMonths]);

  return (
    <div style={{ maxWidth: 380, margin: "40px auto", fontFamily: "sans-serif" }}>
      <h2>Loan EMI Calculator</h2>

      <label>
        Loan Amount (₹)
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          style={{ display: "block", width: "100%", margin: "6px 0 12px", padding: 8 }}
        />
      </label>

      <label>
        Interest Rate (% p.a.)
        <input
          type="number"
          step="0.1"
          value={rate}
          onChange={(e) => setRate(e.target.value)}
          style={{ display: "block", width: "100%", margin: "6px 0 12px", padding: 8 }}
        />
      </label>

      <label>
        Tenure (Months)
        <input
          type="number"
          value={tenureMonths}
          onChange={(e) => setTenureMonths(e.target.value)}
          style={{ display: "block", width: "100%", margin: "6px 0 12px", padding: 8 }}
        />
      </label>

      {error ? (
        <p style={{ color: "crimson" }}>{error}</p>
      ) : (
        <div style={{ background: "#f4f4f5", padding: 12, borderRadius: 8 }}>
          <p><strong>Monthly EMI:</strong> ₹{emi.toLocaleString("en-IN")}</p>
          <p><strong>Total Interest:</strong> ₹{totalInterest.toLocaleString("en-IN")}</p>
        </div>
      )}
    </div>
  );
}
