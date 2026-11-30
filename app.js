const STORAGE_KEY = "student_system_records_v1";
const NEXT_ID_KEY = "student_system_next_id_v1";
const ALLOWED_YEARS = ["1", "2", "3", "4"];

const DEFAULT_STUDENTS = [
  {
    id: 1,
    student_number: "2026-002",
    full_name: "Morgan Reyes",
    email: "morgan@example.com",
    course: "BS Information Technology",
    year_level: 1,
  },
  {
    id: 2,
    student_number: "2026-003",
    full_name: "Amina Salik",
    email: "amina@example.com",
    course: "BS Computer Science",
    year_level: 3,
  },
  {
    id: 3,
    student_number: "2026-004",
    full_name: "Noah Bautista",
    email: "noah@example.com",
    course: "BS Information Systems",
    year_level: 2,
  },
];

function resetStudents() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_STUDENTS));
  localStorage.setItem(NEXT_ID_KEY, "4");
}

function getStudents() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    resetStudents();
    return JSON.parse(localStorage.getItem(STORAGE_KEY));
  }
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveStudents(records) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

function getNextId() {
  const current = parseInt(localStorage.getItem(NEXT_ID_KEY) || "4", 10);
  const next = Number.isNaN(current) ? 4 : current;
  localStorage.setItem(NEXT_ID_KEY, String(next + 1));
  return next;
}

function getStudentById(id) {
  if (!Number.isInteger(id) || id < 1) return null;
  return getStudents().find((r) => r.id === id) || null;
}

function getQueryId() {
  const params = new URLSearchParams(window.location.search);
  const raw = params.get("id");
  if (!raw || !/^\d+$/.test(raw)) return null;
  const id = parseInt(raw, 10);
  return id >= 1 ? id : null;
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateStudent(values) {
  const errors = [];

  if (values.student_number === "") {
    errors.push("Student number is required.");
  } else if (values.student_number.length > 30) {
    errors.push("Student number must be 30 characters or fewer.");
  }

  if (values.full_name === "") {
    errors.push("Full name is required.");
  } else if (values.full_name.length > 100) {
    errors.push("Full name must be 100 characters or fewer.");
  }

  if (values.email === "") {
    errors.push("Email is required.");
  } else if (values.email.length > 100) {
    errors.push("Email must be 100 characters or fewer.");
  } else if (!isValidEmail(values.email)) {
    errors.push("Please enter a valid email address.");
  }

  if (values.course === "") {
    errors.push("Course is required.");
  } else if (values.course.length > 100) {
    errors.push("Course must be 100 characters or fewer.");
  }

  if (!ALLOWED_YEARS.includes(values.year_level)) {
    errors.push("Year level must be a whole number from 1 to 4.");
  }

  return errors;
}

function renderErrors(container, errors) {
  container.innerHTML = "";
  if (errors.length === 0) {
    container.hidden = true;
    return;
  }
  errors.forEach((msg) => {
    const li = document.createElement("li");
    li.textContent = msg;
    container.appendChild(li);
  });
  container.hidden = false;
}
