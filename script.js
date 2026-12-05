
// =====================================
// STUDENTHUB - FRONTEND APPLICATION
// =====================================

const STORAGE_KEY = "studentHubRecords";

// Get HTML elements
const form = document.getElementById("studentForm");
const nameInput = document.getElementById("name");
const dobInput = document.getElementById("dob");
const subjectInput = document.getElementById("subject");
const message = document.getElementById("message");

const dashboardList = document.getElementById("dashboardList");
const recordsList = document.getElementById("recordsList");

const saveBtn = document.getElementById("saveBtn");

// =====================================
// LOAD STUDENTS FROM LOCAL STORAGE
// =====================================

function getStudents() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        const data = saved ? JSON.parse(saved) : [];

        return Array.isArray(data) ? data : [];
    } catch (error) {
        console.error("Could not load student records:", error);
        return [];
    }
}

let students = getStudents();

function saveStudents() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
}

// =====================================
// SIDEBAR NAVIGATION
// =====================================

const views = {
    dashboard: document.getElementById("dashboardView"),
    registration: document.getElementById("registrationView"),
    records: document.getElementById("recordsView")
};

const titles = {
    dashboard: "Dashboard",
    registration: "New Registration",
    records: "Student Records"
};

function showView(viewName) {
    if (!views[viewName]) return;

    Object.keys(views).forEach(function(key) {
        views[key].classList.remove("active-view");
    });

    views[viewName].classList.add("active-view");

    document.querySelectorAll(".nav-link").forEach(function(button) {
        button.classList.toggle(
            "active",
            button.dataset.view === viewName
        );
    });

    document.getElementById("pageTitle").textContent =
        titles[viewName];
}

document.querySelectorAll(".nav-link").forEach(function(button) {
    button.addEventListener("click", function() {
        showView(button.dataset.view);
    });
});

document.querySelectorAll("[data-go]").forEach(function(button) {
    button.addEventListener("click", function() {
        showView(button.dataset.go);
    });
});

// =====================================
// DATE VALIDATION
// =====================================

dobInput.max = new Date().toISOString().split("T")[0];

// =====================================
// ADD NEW STUDENT
// =====================================

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = nameInput.value.trim();
    const dob = dobInput.value;
    const subject = subjectInput.value;

    message.classList.remove("error");

    if (!name || !dob || !subject) {
        message.textContent = "Please fill in all the fields.";
        message.classList.add("error");
        return;
    }

    if (dob > new Date().toISOString().split("T")[0]) {
        message.textContent = "Date of birth cannot be in the future.";
        message.classList.add("error");
        return;
    }

    const newStudent = {
        id: Date.now().toString() + Math.random().toString(36).slice(2),
        name: name,
        dob: dob,
        subject: subject,
        createdAt: new Date().toISOString()
    };

    students.push(newStudent);

    try {
        saveStudents();
    } catch (error) {
        students.pop();
        message.textContent = "Unable to save data in this browser.";
        message.classList.add("error");
        return;
    }

    form.reset();

    message.textContent = "Student registered successfully!";
    message.classList.remove("error");

    renderApplication();
});

// =====================================
// DISPLAY STUDENT RECORDS
// =====================================

function formatDate(date) {
    if (!date) return "—";

    const parts = date.substring(0, 10).split("-");
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

function renderTable(container, searchValue = "") {
    container.innerHTML = "";

    const filteredStudents = students.filter(function(student) {
        const name = student.name.toLowerCase();
        const subject = student.subject.toLowerCase();

        return name.includes(searchValue) ||
               subject.includes(searchValue);
    });

    if (filteredStudents.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 5;
        cell.className = "empty";
        cell.textContent = "No student records found.";

        row.appendChild(cell);
        container.appendChild(row);
        return;
    }

    filteredStudents.forEach(function(student) {
        const row = document.createElement("tr");

        const index = students.findIndex(function(item) {
            return item.id === student.id;
        });

        const values = [
            index + 1,
            student.name,
            formatDate(student.dob),
            student.subject
        ];

        values.forEach(function(value) {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            deleteStudent(student.id);
        });

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        container.appendChild(row);
    });
}

// =====================================
// DASHBOARD STATISTICS
// =====================================

function updateDashboard() {
    document.getElementById("totalStudents").textContent =
        students.length;

    const uniqueSubjects = new Set(
        students.map(student => student.subject)
    );

    document.getElementById("totalSubjects").textContent =
        uniqueSubjects.size;

    const latest = [...students].sort(function(a, b) {
        return new Date(b.createdAt) - new Date(a.createdAt);
    })[0];

    document.getElementById("latestStudent").textContent =
        latest ? latest.name : "—";
}

// =====================================
// SEARCH
// =====================================

function displayStudents() {
    const dashboardSearch =
        document.getElementById("dashboardSearch").value
            .trim().toLowerCase();

    const recordsSearch =
        document.getElementById("recordsSearch").value
            .trim().toLowerCase();

    renderTable(dashboardList, dashboardSearch);
    renderTable(recordsList, recordsSearch);
}

document.getElementById("dashboardSearch")
    .addEventListener("input", displayStudents);

document.getElementById("recordsSearch")
    .addEventListener("input", displayStudents);

// =====================================
// DELETE STUDENT
// =====================================

function deleteStudent(id) {
    const confirmed = confirm(
        "Are you sure you want to delete this student?"
    );

    if (!confirmed) return;

    students = students.filter(function(student) {
        return student.id !== id;
    });

    saveStudents();
    renderApplication();

    message.textContent = "Student deleted successfully.";
    message.classList.remove("error");
}

// =====================================
// EXPORT DATA
// =====================================

function getExportData() {
    return students.map(function(student, index) {
        return {
            "Serial Number": index + 1,
            "Student Name": student.name,
            "Date of Birth": student.dob,
            "Subject": student.subject
        };
    });
}

// =====================================
// DOWNLOAD CSV
// =====================================

function downloadCSV() {
    if (students.length === 0) {
        alert("No student records available to download.");
        return;
    }

    const headers = [
        "Serial Number",
        "Student Name",
        "Date of Birth",
        "Subject"
    ];

    const rows = getExportData().map(function(student) {
        return headers.map(function(header) {
            const value = String(student[header] ?? "");
            return '"' + value.replace(/"/g, '""') + '"';
        }).join(",");
    });

    const csvContent = "\uFEFF" +
        [headers.join(","), ...rows].join("\r\n");

    const blob = new Blob([csvContent], {
        type: "text/csv;charset=utf-8;"
    });

    downloadFile(blob, "student_records.csv");
}

// =====================================
// DOWNLOAD EXCEL
// =====================================

function downloadExcel() {
    if (students.length === 0) {
        alert("No student records available to download.");
        return;
    }

    if (typeof XLSX === "undefined") {
        alert("Excel library could not load. Check your internet connection.");
        return;
    }

    const worksheet = XLSX.utils.json_to_sheet(getExportData());

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
        workbook,
        worksheet,
        "Student Records"
    );

    XLSX.writeFile(workbook, "student_records.xlsx");
}

// =====================================
// DOWNLOAD HELPER
// =====================================

function downloadFile(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = filename;

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(function() {
        URL.revokeObjectURL(url);
    }, 1000);
}

// =====================================
// DOWNLOAD BUTTONS
// =====================================

document.getElementById("csvBtn")
    .addEventListener("click", downloadCSV);

document.getElementById("excelBtn")
    .addEventListener("click", downloadExcel);

document.getElementById("recordsCsvBtn")
    .addEventListener("click", downloadCSV);

document.getElementById("recordsExcelBtn")
    .addEventListener("click", downloadExcel);

// =====================================
// REFRESH APPLICATION
// =====================================

function renderApplication() {
    displayStudents();
    updateDashboard();
}

// Initial display
renderApplication();
