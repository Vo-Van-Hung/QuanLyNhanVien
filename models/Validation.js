export class Validation {
    required(value, isError, message) {
        if (value.trim() === '') {
            document.getElementById(isError).innerHTML = message;
            return false;
        }
        document.getElementById(isError).innerHTML = '';
        return true;
    }

    minMaxLength(value, min, max, isError, message) {
        if (value.trim().length < min || value.trim().length > max) {
            document.getElementById(isError).innerHTML = message;
            return false;
        }

        document.getElementById(isError).innerHTML = '';
        return true;
    }

    name(value, idError, message) {
        // Regex: chỉ cho phép chữ cái (bao gồm dấu tiếng Việt) và khoảng trắng
        const namePattern = /^[A-Za-zÀ-ỹ\s]+$/;

        if (!namePattern.test(value.trim())) {
            document.getElementById(idError).innerHTML = message;
            return false;
        }
        document.getElementById(idError).innerHTML = "";
        return true;
    }

    email(value, idError, message) {
        // Regex kiểm tra định dạng email chuẩn
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(value.trim())) {
            document.getElementById(idError).innerHTML = message;
            document.getElementById(idError).classList.add("text-danger");
            return false;
        }
        document.getElementById(idError).innerHTML = "";
        return true;
    }

    workingDay(value, idError, message) {
        // Định dạng mm/dd/yyyy
        const datePattern = /^(0[1-9]|1[0-2])\/(0[1-9]|[12]\d|3[01])\/(19|20)\d{2}$/;

        if (value.trim() === "") {
            document.getElementById(idError).innerHTML = "Ngày làm không được để trống";
            document.getElementById(idError).classList.add("text-danger");
            return false;
        }

        if (!datePattern.test(value.trim())) {
            document.getElementById(idError).innerHTML = message;
            document.getElementById(idError).classList.add("text-danger");
            return false;
        }

        // Kiểm tra hợp lệ thực tế (vd: 02/30 là sai)
        const [month, day, year] = value.split("/").map(Number);
        const date = new Date(year, month - 1, day);
        if (date.getMonth() + 1 !== month || date.getDate() !== day || date.getFullYear() !== year) {
            document.getElementById(idError).innerHTML = "day work is not available.";
            document.getElementById(idError).classList.add("text-danger");
            return false;
        }

        document.getElementById(idError).innerHTML = "";
        return true;
    }
    salary(value, idError, message) {
        if (value.trim() === "") {
            document.getElementById(idError).innerHTML = "Salary cannot be left blank.";
            document.getElementById(idError).classList.add("text-danger");
            return false;
        }

        // Kiểm tra có phải là số không
        if (isNaN(value) || Number(value) <= 0) {
            document.getElementById(idError).innerHTML = message;
            document.getElementById(idError).classList.add("text-danger");
            return false;
        }

        document.getElementById(idError).innerHTML = "";
        return true;
    }

    validateWorkingHours(value, isError, message) {
    if (value.trim() === '') {
        document.getElementById(isError).innerHTML = message;
        return false;
    }

    const hours = Number(value);
    if (isNaN(hours) || hours < 80 || hours > 200) {
        document.getElementById(isError).innerHTML = "Monthly working hours must be between 80 and 200 hours and cannot be left blank.";
        return false;
    }

    document.getElementById(isError).innerHTML = '';
    return true;
}

}