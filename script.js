let students = JSON.parse(localStorage.getItem("students")) || [];
let editIndex = null;

const form = document.getElementById("studentForm");
const table = document.getElementById("studentTable");

function renderTable() {
    table.innerHTML = "";

    students.forEach((student, index) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.id}</td>
            <td>${student.email}</td>
            <td>${student.contact}</td>
            <td>
                <button onclick="editStudent(${index})">Edit</button>
                <button onclick="deleteStudent(${index})">Delete</button>
            </td>
        `;
        table.appendChild(row);
    });

    localStorage.setItem("students", JSON.stringify(students));
}

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const id = document.getElementById("studentId").value.trim();
    const email = document.getElementById("email").value.trim();
    const contact = document.getElementById("contact").value.trim();

    if (!name || !id || !email || !contact) {
        alert("All fields are required");
        return;
    }

    if (!/^[A-Za-z ]+$/.test(name)) {
        alert("Name must contain only letters");
        return;
    }

    if (!/^\d+$/.test(id)) {
        alert("Student ID must be numeric");
        return;
    }

    if (!/^\d{10,}$/.test(contact)) {
        alert("Contact number must have at least 10 digits");
        return;
    }

    const studentData = { name, id, email, contact };

    if (editIndex === null) {
        students.push(studentData);
    } else {
        students[editIndex] = studentData;
        editIndex = null;
    }

    form.reset();
    renderTable();
});

function editStudent(index) {
    const s = students[index];
    document.getElementById("name").value = s.name;
    document.getElementById("studentId").value = s.id;
    document.getElementById("email").value = s.email;
    document.getElementById("contact").value = s.contact;

    editIndex = index;
}

function deleteStudent(index) {
    if (confirm("Are you sure?")) {
        students.splice(index, 1);
        renderTable();
    }
}

renderTable();
