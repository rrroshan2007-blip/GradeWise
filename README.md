# GradeWise – Student Grade Calculator

## Overview

**GradeWise – Student Grade Calculator** is a lightweight, responsive academic web application built with HTML5, CSS3, and Vanilla JavaScript. It enables students, educators, and academic reviewers to compute total marks, average percentage, final letter grade, and pass/fail status from five subject scores in a clean, distraction-free interface.

---

## Objectives of the Project

- Build a functional client-side academic calculator without relying on external frameworks, libraries, or backend services.
- Practice semantic HTML5 structure, accessible form design, and responsive CSS3 layout techniques.
- Implement thorough client-side input validation and edge-case handling using Vanilla JavaScript.
- Deliver a polished, publication-ready user interface suited for a college-level academic mini project.

---

## Technologies Used

- **HTML5** — Semantic page structure, accessible form labels, and ARIA live regions.
- **CSS3** — Custom properties, CSS Grid, Flexbox, and responsive media queries.
- **Vanilla JavaScript (ES6)** — DOM manipulation, input validation, arithmetic calculations, and state reset handling.

---

## Features and Functionality

- **Student Name Input**: Captures and validates the student's full name.
- **Five Subject Mark Fields**: Accepts numeric scores (including decimals) from `0` to `100` for:
  1. Mathematics
  2. Science
  3. English
  4. Computer Science
  5. Social Studies
- **Comprehensive Input Validation**:
  - Detects empty fields and whitespace-only entries.
  - Rejects non-numeric or malformed subject inputs.
  - Enforces the valid range of `0` to `100` for every subject.
  - Displays clear, field-level error messages and a form-level summary alert.
- **Automated Calculations**:
  - Computes total marks out of `500`.
  - Calculates average percentage formatted to two decimal places.
  - Assigns a letter grade (`A+` through `F`) and `Pass` / `Fail` status.
- **Formatted Results Panel**: Displays student name, total marks, average percentage, final grade, and pass/fail badge.
- **Reset Functionality**: Clears all input fields, validation messages, and displayed results in one click.
- **Responsive Design**: Adapts smoothly across desktop, tablet, and mobile viewports.

---

## Grading Criteria

Results are evaluated from the overall average percentage across the five subjects (out of `500` total marks):

| Average Percentage | Letter Grade |
| ------------------ | ------------ |
| 90% – 100%         | A+           |
| 80% – 89%          | A            |
| 70% – 79%          | B            |
| 60% – 69%          | C            |
| 50% – 59%          | D            |
| Below 50%          | F            |

- **Pass / Fail Rule**: A minimum overall average of **40%** (`200 / 500` marks) is required to achieve **Pass** status. Scores below **40%** result in **Fail**.

---

## Project Folder Structure

```text
GradeWise/
├── index.html
├── style.css
├── script.js
└── README.md
```

---

## Instructions to Download or Clone the Repository

Clone the repository using Git:

```bash
git clone https://github.com/rrroshan2007-blip/GradeWise.git
cd GradeWise
```

Alternatively, download the repository as a ZIP archive from GitHub and extract the `GradeWise` folder to your computer.

---

## Instructions to Execute the Application

No build tools, package managers, or local servers are required.

1. Open the `GradeWise` folder.
2. Double-click `index.html` to open it directly in any modern web browser (Chrome, Firefox, Edge, or Safari).
3. Enter the student's full name and marks (`0–100`) for all five subjects.
4. Click **Calculate Results** to view the computed summary, or **Reset** to clear all fields.

---

## Example Calculation

Suppose a student named **Aarav Sharma** scores the following marks:

- **Mathematics**: `92`
- **Science**: `85`
- **English**: `88`
- **Computer Science**: `94`
- **Social Studies**: `81`

**Step-by-step calculation:**

- **Total Marks**: `92 + 85 + 88 + 94 + 81 = 440 / 500`
- **Average Percentage**: `(440 / 500) × 100 = 88.00%`
- **Final Grade**: `A` (falls within 80% – 89%)
- **Pass / Fail Status**: `Pass` (88.00% ≥ 40%)

---

## Conclusion

**GradeWise – Student Grade Calculator** demonstrates how clean HTML5, thoughtful CSS3 styling, and structured Vanilla JavaScript can be combined to build a reliable, accessible, and visually refined academic tool without external dependencies.
