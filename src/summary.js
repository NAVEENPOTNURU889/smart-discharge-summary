function clean(value, fallback = "Not recorded") {
  const text = String(value ?? "").trim();
  return text || fallback;
}

function list(value) {
  if (Array.isArray(value)) return value.map((v) => String(v).trim()).filter(Boolean);
  return String(value ?? "")
    .split(/\n|;/)
    .map((v) => v.trim())
    .filter(Boolean);
}

function bulletSection(title, items) {
  const lines = items.length ? items.map((item) => `- ${item}`) : ["- Not recorded"];
  return `${title}\n${lines.join("\n")}`;
}

/**
 * Build a structured discharge summary from doctor-entered patient details.
 * This local generator works without any API key. An external AI API can be
 * connected later through environment variables (see README).
 */
function generateSummary(input = {}) {
  const patient = {
    name: clean(input.patientName),
    age: clean(input.age),
    gender: clean(input.gender),
    patientId: clean(input.patientId),
    admissionDate: clean(input.admissionDate),
    dischargeDate: clean(input.dischargeDate),
    doctor: clean(input.doctorName),
    department: clean(input.department),
  };

  const diagnosis = list(input.diagnosis);
  const treatment = list(input.treatment);
  const medicines = list(input.medicines);
  const advice = list(input.advice);
  const followUp = clean(input.followUp);
  const condition = clean(input.conditionAtDischarge, "Stable");

  const sections = [
    "SMART DISCHARGE SUMMARY",
    "=======================",
    "",
    "Patient Details",
    `Name: ${patient.name}`,
    `Age / Gender: ${patient.age} / ${patient.gender}`,
    `Patient ID: ${patient.patientId}`,
    `Admission Date: ${patient.admissionDate}`,
    `Discharge Date: ${patient.dischargeDate}`,
    `Department: ${patient.department}`,
    `Treating Doctor: ${patient.doctor}`,
    "",
    bulletSection("Diagnosis", diagnosis),
    "",
    bulletSection("Treatment Given", treatment),
    "",
    `Condition at Discharge\n- ${condition}`,
    "",
    bulletSection("Medicines Prescribed", medicines),
    "",
    bulletSection("Advice on Discharge", advice),
    "",
    `Follow-up\n- ${followUp}`,
    "",
    "Note: This summary was prepared with software assistance and must be reviewed and approved by the treating doctor before it is given to the patient.",
  ];

  return {
    patient,
    diagnosis,
    treatment,
    medicines,
    advice,
    followUp,
    conditionAtDischarge: condition,
    summaryText: sections.join("\n"),
    generatedAt: new Date().toISOString(),
  };
}

function validateInput(input = {}) {
  const errors = [];
  if (!String(input.patientName ?? "").trim()) errors.push("patientName is required");
  if (!list(input.diagnosis).length) errors.push("diagnosis is required");
  if (!list(input.treatment).length) errors.push("treatment is required");
  return errors;
}

module.exports = { generateSummary, validateInput, list };
