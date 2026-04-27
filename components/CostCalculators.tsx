"use client";

import { useMemo, useState } from "react";

export default function CostCalculators() {
  const [constructionArea, setConstructionArea] = useState(1200);
  const [constructionRate, setConstructionRate] = useState(2100);

  const [interiorType, setInteriorType] = useState<"2bhk" | "3bhk">("2bhk");
  const [emiPrincipal, setEmiPrincipal] = useState(5000000);
  const [emiRate, setEmiRate] = useState(9.5);
  const [emiYears, setEmiYears] = useState(20);

  const constructionEstimate = useMemo(
    () => constructionArea * constructionRate,
    [constructionArea, constructionRate]
  );

  const interiorEstimate = interiorType === "2bhk" ? 650000 : 980000;

  const emi = useMemo(() => {
    const monthlyRate = emiRate / 12 / 100;
    const n = emiYears * 12;
    const factor = Math.pow(1 + monthlyRate, n);
    return (emiPrincipal * monthlyRate * factor) / (factor - 1);
  }, [emiPrincipal, emiRate, emiYears]);

  return (
    <section className="section">
      <div className="container calculators-grid">
        <article className="card">
          <h3>Construction Cost Calculator</h3>
          <label>
            Built-up Area (sqft)
            <input
              type="number"
              min={400}
              value={constructionArea}
              onChange={(e) => setConstructionArea(Number(e.target.value))}
            />
          </label>
          <label>
            Rate per sqft (INR)
            <input
              type="number"
              min={1200}
              value={constructionRate}
              onChange={(e) => setConstructionRate(Number(e.target.value))}
            />
          </label>
          <p className="estimate">Estimated Civil Cost: ₹{constructionEstimate.toLocaleString("en-IN")}</p>
        </article>

        <article className="card">
          <h3>Interior Package Estimator</h3>
          <label>
            Select Package
            <select
              value={interiorType}
              onChange={(e) => setInteriorType(e.target.value as "2bhk" | "3bhk")}
            >
              <option value="2bhk">2BHK Smart Package</option>
              <option value="3bhk">3BHK Premium Package</option>
            </select>
          </label>
          <p className="estimate">Estimated Package: ₹{interiorEstimate.toLocaleString("en-IN")}</p>
          <p className="muted">Includes modular kitchen, wardrobes, TV unit and false ceiling scope.</p>
        </article>

        <article className="card">
          <h3>EMI Estimator</h3>
          <label>
            Loan Amount
            <input
              type="number"
              value={emiPrincipal}
              onChange={(e) => setEmiPrincipal(Number(e.target.value))}
            />
          </label>
          <label>
            Interest Rate (%)
            <input type="number" step="0.1" value={emiRate} onChange={(e) => setEmiRate(Number(e.target.value))} />
          </label>
          <label>
            Tenure (Years)
            <input type="number" value={emiYears} onChange={(e) => setEmiYears(Number(e.target.value))} />
          </label>
          <p className="estimate">Monthly EMI: ₹{Number.isFinite(emi) ? emi.toFixed(0) : "0"}</p>
        </article>
      </div>
    </section>
  );
}
