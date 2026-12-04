/**
 * GradeWise – Student Grade Calculator
 * Handles input validation, grade calculation, result rendering, and form reset.
 */

(function () {
  "use strict";

  const TOTAL_SUBJECTS = 5;
  const MAX_MARKS_PER_SUBJECT = 100;
  const MAX_TOTAL_MARKS = TOTAL_SUBJECTS * MAX_MARKS_PER_SUBJECT;
  const PASS_PERCENTAGE = 40;

  const form = document.getElementById("grade-form");
  const studentNameInput = document.getElementById("student-name");
  const studentNameError = document.getElementById("student-name-error");
  const subjectInputs = Array.from(document.querySelectorAll(".subject-input"));
  const formAlert = document.getElementById("form-alert");
  const resetButton = document.getElementById("reset-btn");

  const resultsSection = document.getElementById("results-section");
  const resultsPlaceholder = document.getElementById("results-placeholder");
  const resultsBody = document.getElementById("results-body");
  const statusBadge = document.getElementById("status-badge");
  const resultStudentName = document.getElementById("result-student-name");
  const resultTotalMarks = document.getElementById("result-total-marks");
  const resultPercentage = document.getElementById("result-percentage");
  const resultGrade = document.getElementById("result-grade");
  const resultStatus = document.getElementById("result-status");

  /**
   * Validates the student's full name.
   * Ensures it is non-empty, contains at least two characters, and uses valid name characters.
   */
  function validateStudentName(rawValue) {
    const trimmed = rawValue.trim();

    if (!trimmed) {
      return {
        valid: false,
        message: "Please enter the student's full name."
      };
    }

    if (trimmed.length < 2) {
      return {
        valid: false,
        message: "Student name must be at least 2 characters long."
      };
    }

    const namePattern = /^[A-Za-z\u00C0-\u024F\s.'-]+$/;
    const hasLetter = /[A-Za-z\u00C0-\u024F]/.test(trimmed);

    if (!namePattern.test(trimmed) || !hasLetter) {
      return {
        valid: false,
        message: "Please enter a valid name using letters, spaces, hyphens, apostrophes, or periods."
      };
    }

    return {
      valid: true,
      value: trimmed.replace(/\s+/g, " ")
    };
  }

  /**
   * Validates a single subject mark input.
   * Accepts integers or decimals between 0 and 100 inclusive.
   */
  function validateSubjectMark(rawValue, subjectName) {
    const trimmed = rawValue.trim();

    if (!trimmed) {
      return {
        valid: false,
        message: "Please enter marks for " + subjectName + "."
      };
    }

    // Reject scientific notation, commas, or non-numeric characters
    const numericPattern = /^[+-]?\d+(\.\d+)?$/;
    if (!numericPattern.test(trimmed)) {
      return {
        valid: false,
        message: "Enter a valid numeric mark for " + subjectName + "."
      };
    }

    const mark = Number(trimmed);

    if (!Number.isFinite(mark) || mark < 0 || mark > MAX_MARKS_PER_SUBJECT) {
      return {
        valid: false,
        message: "Marks for " + subjectName + " must be between 0 and 100."
      };
    }

    return {
      valid: true,
      value: mark === 0 ? 0 : mark
    };
  }

  /**
   * Displays or clears an error state on a specific form field.
   */
  function setFieldError(inputElement, errorElement, message) {
    if (message) {
      inputElement.classList.add("input-invalid");
      inputElement.setAttribute("aria-invalid", "true");
      errorElement.textContent = message;
    } else {
      inputElement.classList.remove("input-invalid");
      inputElement.removeAttribute("aria-invalid");
      errorElement.textContent = "";
    }
  }

  /**
   * Shows or hides the top-level form validation banner.
   */
  function setFormAlert(message) {
    if (message) {
      formAlert.textContent = message;
      formAlert.hidden = false;
    } else {
      formAlert.textContent = "";
      formAlert.hidden = true;
    }
  }

  /**
   * Assigns an academic letter grade from the calculated percentage.
   * Ranges: A+ (90-100), A (80-89.xx), B (70-79.xx), C (60-69.xx), D (50-59.xx), F (< 50).
   */
  function determineGrade(percentage) {
    if (percentage >= 90) {
      return "A+";
    }
    if (percentage >= 80) {
      return "A";
    }
    if (percentage >= 70) {
      return "B";
    }
    if (percentage >= 60) {
      return "C";
    }
    if (percentage >= 50) {
      return "D";
    }
    return "F";
  }

  /**
   * Formats numbers cleanly (avoids floating-point noise like 85.30000000000001).
   */
  function formatTotalMarks(total) {
    const rounded = Math.round(total * 100) / 100;
    return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2);
  }

  /**
   * Renders the calculated academic summary in the results panel.
   */
  function displayResults(studentName, totalMarks, percentage, grade, isPass) {
    resultStudentName.textContent = studentName;
    resultTotalMarks.textContent = formatTotalMarks(totalMarks) + " / " + MAX_TOTAL_MARKS;
    resultPercentage.textContent = percentage.toFixed(2) + "%";
    resultGrade.textContent = grade;

    const statusText = isPass ? "Pass" : "Fail";
    resultStatus.textContent = statusText;
    resultStatus.classList.remove("metric-status-pass", "metric-status-fail");
    resultStatus.classList.add(isPass ? "metric-status-pass" : "metric-status-fail");

    statusBadge.textContent = statusText;
    statusBadge.classList.remove("status-idle", "status-pass", "status-fail");
    statusBadge.classList.add(isPass ? "status-pass" : "status-fail");

    resultsPlaceholder.hidden = true;
    resultsBody.hidden = false;
  }

  /**
   * Restores the results panel to its initial pre-calculation state.
   */
  function resetResultsDisplay() {
    resultStudentName.textContent = "—";
    resultTotalMarks.textContent = "—";
    resultPercentage.textContent = "—";
    resultGrade.textContent = "—";
    resultStatus.textContent = "—";
    resultStatus.classList.remove("metric-status-pass", "metric-status-fail");

    statusBadge.textContent = "Pending";
    statusBadge.classList.remove("status-pass", "status-fail");
    statusBadge.classList.add("status-idle");

    resultsBody.hidden = true;
    resultsPlaceholder.hidden = false;
  }

  /**
   * Validates all inputs, calculates results if valid, or focuses the first invalid input.
   */
  function handleFormSubmit(event) {
    event.preventDefault();

    let firstInvalidInput = null;
    let errorCount = 0;

    // Validate student name
    const nameResult = validateStudentName(studentNameInput.value);
    if (!nameResult.valid) {
      setFieldError(studentNameInput, studentNameError, nameResult.message);
      firstInvalidInput = studentNameInput;
      errorCount += 1;
    } else {
      setFieldError(studentNameInput, studentNameError, "");
    }

    // Validate each subject mark
    const marks = [];
    subjectInputs.forEach(function (input) {
      const subjectName = input.getAttribute("data-subject") || "this subject";
      const errorElement = document.getElementById(input.id + "-error");
      const markResult = validateSubjectMark(input.value, subjectName);

      if (!markResult.valid) {
        setFieldError(input, errorElement, markResult.message);
        if (!firstInvalidInput) {
          firstInvalidInput = input;
        }
        errorCount += 1;
      } else {
        setFieldError(input, errorElement, "");
        marks.push(markResult.value);
      }
    });

    if (errorCount > 0) {
      resetResultsDisplay();
      setFormAlert(
        "Please fix " +
          errorCount +
          (errorCount === 1 ? " highlighted field" : " highlighted fields") +
          " before calculating results."
      );
      if (firstInvalidInput) {
        firstInvalidInput.focus();
      }
      return;
    }

    setFormAlert("");

    // Calculate total, average percentage, grade, and pass/fail status
    const totalMarks = marks.reduce(function (sum, mark) {
      return sum + mark;
    }, 0);
    const rawPercentage = (totalMarks / MAX_TOTAL_MARKS) * 100;
    const percentage = Math.round(rawPercentage * 100) / 100;
    const grade = determineGrade(percentage);
    const isPass = percentage >= PASS_PERCENTAGE;

    displayResults(nameResult.value, totalMarks, percentage, grade, isPass);

    // Ensure the results panel is visible on smaller screens
    if (window.innerWidth <= 900 && typeof resultsSection.scrollIntoView === "function") {
      resultsSection.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  /**
   * Clears all form inputs, error messages, and calculated results.
   */
  function handleReset() {
    form.reset();
    setFormAlert("");
    setFieldError(studentNameInput, studentNameError, "");

    subjectInputs.forEach(function (input) {
      const errorElement = document.getElementById(input.id + "-error");
      setFieldError(input, errorElement, "");
    });

    resetResultsDisplay();
    studentNameInput.focus();
  }

  // Clear or validate individual fields when the user edits them
  studentNameInput.addEventListener("input", function () {
    if (studentNameInput.classList.contains("input-invalid")) {
      const check = validateStudentName(studentNameInput.value);
      setFieldError(studentNameInput, studentNameError, check.valid ? "" : check.message);
      if (check.valid && document.querySelectorAll(".input-invalid").length === 0) {
        setFormAlert("");
      }
    }
  });

  subjectInputs.forEach(function (input) {
    const subjectName = input.getAttribute("data-subject") || "this subject";
    const errorElement = document.getElementById(input.id + "-error");

    input.addEventListener("input", function () {
      if (input.classList.contains("input-invalid")) {
        const check = validateSubjectMark(input.value, subjectName);
        setFieldError(input, errorElement, check.valid ? "" : check.message);
        if (check.valid && document.querySelectorAll(".input-invalid").length === 0) {
          setFormAlert("");
        }
      }
    });
  });

  form.addEventListener("submit", handleFormSubmit);
  resetButton.addEventListener("click", handleReset);
})();
