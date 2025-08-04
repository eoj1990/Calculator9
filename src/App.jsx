import { useState } from "react";

export default function GradeCalculator() { const [inputs, setInputs] = useState({ foodCostDelta: "", operatingCostDelta: "", prAccuracyNonTipped: "", prAccuracyTipped: "", overtimeHours: "", da: "", weekNumber: "", });

const [totalPoints, setTotalPoints] = useState(null); const [grade, setGrade] = useState(""); const [breakdown, setBreakdown] = useState({});

const handleChange = (e) => { setInputs({ ...inputs, [e.target.name]: e.target.value }); };

const resetForm = () => { setInputs({ foodCostDelta: "", operatingCostDelta: "", prAccuracyNonTipped: "", prAccuracyTipped: "", overtimeHours: "", da: "", weekNumber: "", }); setTotalPoints(null); setGrade(""); setBreakdown({}); };

const calculatePoints = () => { let points = 0; const details = {};

const food = parseFloat(inputs.foodCostDelta);
let foodPoints = 0;
if (food <= -0.1) foodPoints = 13;
else if (food <= 0.3) foodPoints = 9;
else if (food <= 0.7) foodPoints = 5;
else if (food <= 1.0) foodPoints = 2;
details.food = foodPoints;
points += foodPoints;

const op = parseFloat(inputs.operatingCostDelta);
let opPoints = 0;
if (op <= -0.3) opPoints = 9;
else if (op <= 0.2) opPoints = 4;
details.operating = opPoints;
points += opPoints;

const prNonTipped = parseFloat(inputs.prAccuracyNonTipped);
let prNTPoints = 0;
if (prNonTipped >= 95) prNTPoints = 9;
else if (prNonTipped >= 90) prNTPoints = 4;
details.prNonTipped = prNTPoints;
points += prNTPoints;

const prTipped = parseFloat(inputs.prAccuracyTipped);
let prTippedPoints = 0;
if (prTipped >= 95) prTippedPoints = 9;
else if (prTipped >= 90) prTippedPoints = 4;
details.prTipped = prTippedPoints;
points += prTippedPoints;

const rawOT = parseFloat(inputs.overtimeHours);
const da = parseFloat(inputs.da);
const week = parseInt(inputs.weekNumber);
const projectedOT = (!isNaN(week) && week >= 1 && week <= 4 && !isNaN(rawOT))
  ? (rawOT / week) * 4
    : NaN;

    let otPoints = 0;
    if (!isNaN(projectedOT) && !isNaN(da)) {
      if (da <= 2500 && projectedOT <= 49.9) otPoints = 13;
        else if (
            (da <= 2500 && projectedOT <= 79.9) ||
                (da <= 3000 && projectedOT <= 59.9) ||
                    (da <= 3500 && projectedOT <= 69.9) ||
                        (da <= 4000 && projectedOT <= 79.9) ||
                            (da > 4000 && projectedOT <= 89.9)
                              ) otPoints = 9;
                                else if (
                                    (da <= 2500 && projectedOT <= 129.9) ||
                                        (da <= 3000 && projectedOT <= 89.9) ||
                                            (da <= 3500 && projectedOT <= 99.9) ||
                                                (da <= 4000 && projectedOT <= 109.9) ||
                                                    (da > 4000 && projectedOT <= 119.9)
                                                      ) otPoints = 4;
                                                      }
                                                      details.overtime = otPoints;
                                                      points += otPoints;

                                                      setBreakdown(details);

                                                      if (points >= 44) setGrade("A");
                                                      else if (points >= 34) setGrade("B");
                                                      else if (points >= 21) setGrade("C");
                                                      else if (points >= 11) setGrade("D");
                                                      else setGrade("F");

                                                      setTotalPoints(points);

                                                      };

                                                      return ( <div style={{ maxWidth: 600, margin: "0 auto", padding: 20 }}> <h2>P&L Grade Calculator</h2> {[ { label: "Food Cost +/- Target (%)", name: "foodCostDelta" }, { label: "Operating Cost +/- Target (%)", name: "operatingCostDelta" }, { label: "PR Accuracy Non-Tipped (%)", name: "prAccuracyNonTipped" }, { label: "PR Accuracy Tipped (%)", name: "prAccuracyTipped" }, { label: "Overtime Hours (PTD Through This Week)", name: "overtimeHours" }, { label: "Week Number (1-4)", name: "weekNumber" }, { label: "DA (Period-to-Date)", name: "da" }, ].map(({ label, name }) => ( <div key={name} style={{ marginBottom: 12 }}> <label>{label}</label> <input type="text" name={name} value={inputs[name]} onChange={handleChange} style={{ width: "100%", padding: 8, marginTop: 4 }} /> </div> ))} <div style={{ display: 'flex', gap: 10 }}> <button onClick={calculatePoints} style={{ padding: 10, marginTop: 10 }}> Calculate Grade </button> <button onClick={resetForm} style={{ padding: 10, marginTop: 10 }}> Reset </button> </div>

                                                      {totalPoints !== null && (
                                                          <div style={{ marginTop: 20, padding: 10, border: "1px solid #ccc" }}>
                                                                <p><strong>Category Breakdown (Earned / Max):</strong></p>
                                                                      <ul>
                                                                              <li>Food Cost: {breakdown.food} / 13</li>
                                                                                      <li>Operating Cost: {breakdown.operating} / 9</li>
                                                                                              <li>PR Accuracy Non-Tipped: {breakdown.prNonTipped} / 9</li>
                                                                                                      <li>PR Accuracy Tipped: {breakdown.prTipped} / 9</li>
                                                                                                              <li>Overtime: {breakdown.overtime} / 13</li>
                                                                                                                    </ul>
                                                                                                                          <p><strong>Total Points:</strong> {totalPoints} / 53</p>
                                                                                                                                <p><strong>Projected Grade:</strong> {grade}</p>
                                                                                                                                      <hr />
                                                                                                                                            <p><strong>Grade Scale:</strong></p>
                                                                                                                                                  <ul>
                                                                                                                                                          <li>A = 44–53 pts</li>
                                                                                                                                                                  <li>B = 34–43 pts</li>
                                                                                                                                                                          <li>C = 21–33 pts</li>
                                                                                                                                                                                  <li>D = 11–20 pts</li>
                                                                                                                                                                                          <li>F = 0–10 pts</li>
                                                                                                                                                                                                </ul>
                                                                                                                                                                                                    </div>
                                                                                                                                                                                                      )}
                                                                                                                                                                                                      </div>

                                                                                                                                                                                                      ); }

                                                                                                                                                                                                      