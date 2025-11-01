

export class Student {
    constructor(account, fullName, email, password, workingDay,baseSalary, position, workingHours) {
        this.account = account;
        this.fullName = fullName;
        this.email = email;
        this.password = password;
        this.workingDay = workingDay;
        this.baseSalary = baseSalary;
        this.position = position;
        this.workingHours = workingHours;
    }

    // calculation total salary
    calcTotalSalary() {

        let totalSalary = 0;

        if (this.position ===  "boss") {
            totalSalary = this.baseSalary * 3;
        } else if (this.position === "manager"){
            totalSalary = this.baseSalary * 2;
        } else {
            totalSalary = this.baseSalary;
        }
        return totalSalary;
    }

    classify() {
        if (this.workingHours >= 192) {
            return "excellent";
        } else if (this.workingHours >= 176) {
            return "good";
        } else if (this.workingHours >= 160) {
            return "fair";
        } else {
            return "average";
        }
    }

}