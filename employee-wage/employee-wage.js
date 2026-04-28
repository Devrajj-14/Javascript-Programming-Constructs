// Employee Wage Problem
// Calculate employee wage based on attendance type

const WAGE_PER_HOUR = 20;
const FULL_DAY_HOURS = 8;
const PART_DAY_HOURS = 4;

// Attendance: 0 = Absent, 1 = Full Day, 2 = Part Day
const attendance = Math.floor(Math.random() * 3); // random 0, 1, or 2

let hoursWorked = 0;
let dailyWage = 0;

if (attendance === 0) {
    hoursWorked = 0;
    console.log("Employee is Absent");
} else if (attendance === 1) {
    hoursWorked = FULL_DAY_HOURS;
    console.log("Employee worked Full Day");
} else {
    hoursWorked = PART_DAY_HOURS;
    console.log("Employee worked Part Day");
}

dailyWage = hoursWorked * WAGE_PER_HOUR;
console.log("Hours Worked: " + hoursWorked);
console.log("Daily Wage: $" + dailyWage);
