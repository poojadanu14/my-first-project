"use client";

import { FormEvent, useState } from "react";

type Industry =
  | "agriculture"
  | "industrial"
  | "food"
  | "environmental";

type Recommendation = {
  type: string;
  code: string;
  description: string;
};

const industryLabels: Record<Industry, string> = {
  agriculture: "Agriculture",
  industrial: "Industrial Cleaning",
  food: "Food & Beverage",
  environmental: "Environmental / Power",
};

function selectNozzle(industry: Industry, flowRate: number): Recommendation {
  if (industry === "agriculture") {
    return flowRate <= 8
      ? {
          type: "Air-inclusion nozzle",
          code: "AI",
          description:
            "A strong demo fit for drift-reduced field application at lower flow rates.",
        }
      : {
          type: "Flat-fan nozzle",
          code: "FF",
          description:
            "A practical demo choice for uniform, higher-volume coverage across a defined spray width.",
        };
  }

  if (industry === "industrial") {
    return flowRate <= 20
      ? {
          type: "Flat-fan nozzle",
          code: "FF",
          description:
            "Well suited in this demo for targeted cleaning with a broad, high-impact spray pattern.",
        }
      : {
          type: "Full-cone nozzle",
          code: "FC",
          description:
            "A useful demo match for higher-volume cleaning where dense, even area coverage is preferred.",
        };
  }

  if (industry === "food") {
    return flowRate <= 15
      ? {
          type: "Full-cone nozzle",
          code: "FC",
          description:
            "A balanced demo option for consistent rinsing and wash-down coverage.",
        }
      : {
          type: "Hollow-cone nozzle",
          code: "HC",
          description:
            "A sample recommendation for fine atomization and efficient surface contact at higher flow.",
        };
  }

  return flowRate <= 35
    ? {
        type: "Hollow-cone nozzle",
        code: "HC",
        description:
          "A representative fit for fine droplet distribution in cooling or gas-conditioning processes.",
      }
    : {
        type: "Full-cone nozzle",
        code: "FC",
        description:
          "A robust demo choice for high-flow coverage in large environmental or power applications.",
      };
}

export default function Home() {
  const [industry, setIndustry] = useState<Industry>("agriculture");
  const [flowRate, setFlowRate] = useState("6");
  const [recommendation, setRecommendation] =
    useState<Recommendation | null>(null);
  const [submittedFlow, setSubmittedFlow] = useState<number | null>(null);
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const flow = Number(flowRate);

    if (!Number.isFinite(flow) || flow <= 0) {
      setError("Enter a flow rate greater than 0.");
      setRecommendation(null);
      return;
    }

    setError("");
    setSubmittedFlow(flow);
    setRecommendation(selectNozzle(industry, flow));
  }

  return (
    <main>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#" aria-label="Lechler Nozzle Selector home">
            <span className="brand-mark" aria-hidden="true">
              L
            </span>
            <span className="brand-copy">
              <strong>LECHLER</strong>
              <span>Nozzle Selector Tool</span>
            </span>
          </a>
          <div className="demo-badge">
            <span aria-hidden="true" />
            Internal demo
          </div>
        </div>
      </header>

      <section className="hero">
        <div className="hero-glow hero-glow-one" aria-hidden="true" />
        <div className="hero-glow hero-glow-two" aria-hidden="true" />
        <div className="page-shell hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Precision starts with the right spray pattern</p>
            <h1>
              Find the right nozzle type for your{" "}
              <span>application.</span>
            </h1>
            <p className="hero-intro">
              Select your industry and target flow rate to get an instant sample
              recommendation for your process.
            </p>

            <div className="trust-row" aria-label="Tool benefits">
              <div>
                <span className="check" aria-hidden="true">
                  ✓
                </span>
                Quick guidance
              </div>
              <div>
                <span className="check" aria-hidden="true">
                  ✓
                </span>
                Application focused
              </div>
              <div>
                <span className="check" aria-hidden="true">
                  ✓
                </span>
                Built for technical teams
              </div>
            </div>

            <div className="pattern-strip" aria-hidden="true">
              <div className="pattern-card">
                <div className="spray flat" />
                <span>Flat-fan</span>
              </div>
              <div className="pattern-card">
                <div className="spray full" />
                <span>Full-cone</span>
              </div>
              <div className="pattern-card">
                <div className="spray hollow" />
                <span>Hollow-cone</span>
              </div>
              <div className="pattern-card">
                <div className="spray air" />
                <span>Air-inclusion</span>
              </div>
            </div>
          </div>

          <div className="selector-card">
            <div className="card-heading">
              <div>
                <p>Application inputs</p>
                <h2>Configure your requirements</h2>
              </div>
              <span className="step-indicator">01</span>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <div className="field-group">
                <label htmlFor="industry">Industry</label>
                <div className="select-wrap">
                  <select
                    id="industry"
                    value={industry}
                    onChange={(event) => {
                      setIndustry(event.target.value as Industry);
                      setRecommendation(null);
                    }}
                  >
                    <option value="agriculture">Agriculture</option>
                    <option value="industrial">Industrial Cleaning</option>
                    <option value="food">Food &amp; Beverage</option>
                    <option value="environmental">
                      Environmental / Power
                    </option>
                  </select>
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="flow-rate">Desired flow rate</label>
                <div className="input-wrap">
                  <input
                    id="flow-rate"
                    inputMode="decimal"
                    min="0.1"
                    step="0.1"
                    type="number"
                    value={flowRate}
                    onChange={(event) => {
                      setFlowRate(event.target.value);
                      setRecommendation(null);
                    }}
                    aria-describedby="flow-help flow-error"
                  />
                  <span>L/min</span>
                </div>
                <p id="flow-help" className="field-help">
                  Enter the total flow required at the nozzle.
                </p>
                {error && (
                  <p id="flow-error" className="field-error">
                    {error}
                  </p>
                )}
              </div>

              <button type="submit" className="primary-button">
                Get recommendation
                <span aria-hidden="true">→</span>
              </button>
            </form>

            <div className="result-area" aria-live="polite">
              {recommendation && submittedFlow !== null ? (
                <div className="result-card">
                  <div className="result-icon" aria-hidden="true">
                    {recommendation.code}
                  </div>
                  <div className="result-content">
                    <p>Recommended nozzle type</p>
                    <h3>{recommendation.type}</h3>
                    <p>{recommendation.description}</p>
                    <dl>
                      <div>
                        <dt>Industry</dt>
                        <dd>{industryLabels[industry]}</dd>
                      </div>
                      <div>
                        <dt>Flow rate</dt>
                        <dd>{submittedFlow} L/min</dd>
                      </div>
                    </dl>
                  </div>
                </div>
              ) : (
                <div className="result-placeholder">
                  <span aria-hidden="true">i</span>
                  Your sample recommendation will appear here.
                </div>
              )}
            </div>

            <p className="demo-note">
              Demo concept only. Final nozzle selection requires review of
              pressure, media, spray angle, material and operating conditions.
            </p>
          </div>
        </div>
      </section>

      <section className="process-band" aria-label="How the selector works">
        <div className="page-shell process-grid">
          <div>
            <span>01</span>
            <p>
              <strong>Select application</strong>
              Choose the industry closest to your process.
            </p>
          </div>
          <div>
            <span>02</span>
            <p>
              <strong>Set target flow</strong>
              Enter the desired flow rate in litres per minute.
            </p>
          </div>
          <div>
            <span>03</span>
            <p>
              <strong>Review guidance</strong>
              Use the result as a starting point for specification.
            </p>
          </div>
        </div>
      </section>

      <footer>
        <div className="page-shell footer-inner">
          <p>Lechler Nozzle Selector Tool</p>
          <p>Internal demo concept · Not for production specification</p>
        </div>
      </footer>
    </main>
  );
}
