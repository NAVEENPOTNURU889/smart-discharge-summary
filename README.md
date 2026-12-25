# Smart Discharge Summary

Smart Discharge Summary is a healthcare web application that helps doctors prepare a clear patient discharge summary quickly. The doctor enters the patient details, diagnosis, treatment, medicines, advice and follow-up plan, and the application generates a structured discharge summary that can be reviewed, copied and printed.

The project is built to reduce manual documentation work in hospitals and to keep discharge summaries complete and easy for patients to understand.

## Features

- Patient, admission and discharge details form
- Diagnosis, treatment, medicines and advice sections
- Structured discharge summary generation through a REST API
- Copy and print options for the generated summary
- Input validation for required fields
- Works without external dependencies or an API key
- API-ready design: an external AI service can be connected later to improve summary wording

## Tech Stack

- Node.js (REST API, no external dependencies)
- HTML, CSS and JavaScript (frontend)
- Node.js built-in test runner

## Project Structure

```text
smart-discharge-summary/
├── public/
│   ├── index.html
│   ├── style.css
│   └── app.js
├── src/
│   ├── server.js
│   └── summary.js
├── test/
│   └── summary.test.js
├── docs/
│   └── sample-output.txt
├── package.json
└── README.md
```

## How to Run

Requirements: Node.js 18 or above.

```bash
git clone https://github.com/NAVEENPOTNURU889/smart-discharge-summary.git
cd smart-discharge-summary
npm start
```

Open http://localhost:3000 in your browser.

## Run Tests

```bash
npm test
```

## API

### Health check

```http
GET /api/health
```

### Generate a discharge summary

```http
POST /api/summary
Content-Type: application/json
```

Example request:

```json
{
  "patientName": "Ramesh Kumar",
  "age": "45 years",
  "gender": "Male",
  "patientId": "P-1024",
  "admissionDate": "2026-12-20",
  "dischargeDate": "2026-12-22",
  "department": "General Medicine",
  "doctorName": "Dr. Sharma",
  "diagnosis": "Viral fever",
  "treatment": "IV fluids\nParacetamol for fever",
  "conditionAtDischarge": "Stable, afebrile",
  "medicines": "Paracetamol 500 mg - twice daily for 3 days",
  "advice": "Take rest for 2 days\nDrink plenty of fluids",
  "followUp": "Review after 5 days or earlier if fever returns"
}
```

The API returns the structured data together with a ready-to-use `summaryText`.

## Future Improvements

- Connect an AI API to improve summary language from doctor notes
- Patient record storage with a database
- Doctor login and role-based access
- PDF download of the discharge summary
- Multi-language summaries for patients

## Author

**Naveen Potnuru**
Final-year B.Tech student in Computer Science and Information Technology at KL University, specialising in Cloud Native Software Engineering.

## Disclaimer

This project is for educational and portfolio purposes. A generated summary must always be reviewed and approved by the treating doctor before it is given to a patient.
