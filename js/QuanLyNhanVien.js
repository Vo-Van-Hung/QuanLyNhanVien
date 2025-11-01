import { Student } from "../models/Student.js";
import { Validation } from "../models/Validation.js";

const validation = new Validation();
let listStudent = []; // mảng lưu nhân viên

const renderStudents = () => {
    let content = '';

    for (const student of listStudent) {
        content += `
            <tr>
				<td>${student.account}</td>
				<td>${student.fullName}</td>
				<td>${student.email}</td>
				<td>${student.workingDay}</td>
				<td>${student.position}</td>
			    <td>${student.calcTotalSalary()}</td>
			    <td>${student.classify()}</td>
                </tr>
                 <button onclick="deleteStudent('${student.account}')" class="btn btn-danger" id="btnDelete">
    <i class="fa fa-trash"></i> Delete
  </button>

  <button onclick="editStudent('${student.account}')"  class="btn btn-warning" id="btnEdit" data-toggle="modal" data-target="#myModal">
    <i class="fa fa-edit"></i> Edit
  </button>

  <button onclick="classifyEmployee()" class="btn btn-primary" id="btnFind">
    <i class="fa fa-search"></i> Find User
  </button>
        `
    }

    document.getElementById("tableDanhSach").innerHTML = content;
}

const getInfoStudent = () => {
    const elements = document.querySelectorAll('form input, form select');

    let student = {};

    for (const element of elements) {
        const { name, value } = element;
        student[name] = value;

    }

    const { account, fullName, email, password, workingDay, baseSalary, position, workingHours } = student;

    const newStudent = new Student(account, fullName, email, password, workingDay, baseSalary, position, workingHours);

    return newStudent;
}

window.deleteStudent = (account) => {


    const index = listStudent.findIndex(std => std.account === account);
    if (index !== -1) {
        listStudent.splice(index, 1);
    }
    renderStudents();
}

window.editStudent = (account) => {
    const student = listStudent.find((std) => std.account === account);

    const elements = document.querySelectorAll('form input, form select');

    elements.forEach(element => {
        const { name } = element;
        element.value = student[name];
    })

    const btnUpdate = document.getElementById("btnCapNhat");
    btnUpdate.setAttribute("data-type", "update");
    btnUpdate.setAttribute("data-account", account); // store original account

}

window.addUser = (event) => {
    event.preventDefault()

    // get info from form
    const student = getInfoStudent();
    listStudent.push(student);

    // validation
    let isValid = true;

    isValid &= validation.required(student.account, "tbTKNV", "Account cannot be left blank.")
        &&
        validation.minMaxLength(student.account, 4, 6, "tbTKNV", "Account must contain 4-6 digits and cannot be left blank.");

    isValid &= validation.name(student.fullName, "tbTen", "Employee name must contain only letters and cannot be left blank.");

    isValid &= validation.email(student.email, "tbEmail", "Password must be 6-10 characters long (containing at least 1 digit, 1 uppercase letter, and 1 special character) and cannot be left blank.");

    isValid &= validation.workingDay(student.workingDay, "tbNgay", "sss");

    isValid &= validation.salary(student.baseSalary, "tbLuongCB", "sss");

    isValid &= validation.validateWorkingHours(student.workingHours, "tbGiolam", "sss");

    if (!isValid) return

    // document.querySelector('form').reset();

    renderStudents();
}

window.updateStudent = (event) => {
    event.preventDefault()

    // get info from form
    const student = getInfoStudent();

    const btnUpdate = document.getElementById("btnCapNhat");
    const type = btnUpdate.getAttribute("data-type");
    const originalAccount = btnUpdate.getAttribute("data-account");

    const index = listStudent.findIndex(std => std.account === student.account);

    if (type === "update") {
        const index = listStudent.findIndex(std => std.account === originalAccount);

        if (index !== -1) {
            listStudent[index] = student;
        } else {
            alert("Không tìm thấy nhân viên để cập nhật!");
            return;
        }
    }


    renderStudents();
    $('#myModal').modal('hide');
}

window.classifyEmployee = () => {
    const type = document.getElementById("searchName").value;

    listStudent = listStudent.filter(employee => employee.classify() === type)

    console.log("Mon ~ employeeType: ", listStudent);

    renderStudents();
}