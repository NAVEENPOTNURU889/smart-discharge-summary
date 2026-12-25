const test = require("node:test");
const assert = require("node:assert/strict");
const { generateSummary, validateInput } = require("../src/summary");

const sample = {
  patientName: "Ramesh Kumar",
  age: "45 years",
  gender: "Male",
  diagnosis: "Viral fever",
  treatment: "IV fluids\nParacetamol for fever",
  medicines: "Paracetamol 500 mg - twice daily for 3 days",
  advice: "Take rest for 2 days",
  followUp: "Review after 5 days",
};

test("generates a structured discharge summary", () => {
  const result = generateSummary(sample);
  assert.match(result.summaryText, /SMART DISCHARGE SUMMARY/);
  assert.match(result.summaryText, /Ramesh Kumar/);
  assert.match(result.summaryText, /Viral fever/);
  assert.match(result.summaryText, /Review after 5 days/);
});

test("validates required fields", () => {
  assert.deepEqual(validateInput(sample), []);
  assert.ok(validateInput({}).length >= 3);
});
