let employees = [
    {name: "Kim Taehyung",
        hourlyRate: 18.5,
        hoursWorked: 38
    },
    {name: "Tanjiro Kamado",
        hourlyRate: 20,
        hoursWorked: 42
    },
    {name: "Tracy Tran",
        hourlyRate: 22.75,
        hoursWorked: 50
    },
    {name: "Khoa Le",
        hourlyRate: 16.75,
        hoursWorked: 40
    },
    {name: "Pat Millers",
        hourlyRate: 19,
        hoursWorked: 41
    }
];

employees.forEach(obj => console.log(`Name: ${obj.name} | Hourly rate: ${obj.hourlyRate}
    | Hours Worked: ${obj.hoursWorked}`));

//Step 03: Calculate base pay
function calculateBasePay(rate, hours) {
    return rate * Math.min(hours, 40); 
}

console.log("=== Employee's Base Pay ===")

employees.forEach(emp => {
    let base = calculateBasePay(emp.hourlyRate, emp.hoursWorked);
    console.log(`${emp.name} : $${base.toFixed(2)}`);
});

//Step 04: Calculayte Overtime Pay
function calculateOvertimePay (rate, hoursWorked) {
    if (hoursWorked > 40) {
        return (rate * 1.5) * (hoursWorked - 40);
    } else {
        return 0;
    }
}

console.log("=== Employee's Overtime Payment ===")

employees.forEach(emp => {
    let overtime = calculateOvertimePay (emp.hourlyRate, emp.hoursWorked);
    console.log(`${emp.name} : $${overtime.toFixed(2)}`);
});

//Step 05: Calculate Taxes (Gross Pay)
function grossPay (base, overtime){
    return (base + overtime) * 0.15;
}

console.log("=== Employee's Gross Pay ===")
employees.forEach(emp => {
    let base = calculateBasePay(emp.hourlyRate, emp.hoursWorked);
    let overtime = calculateOvertimePay (emp.hourlyRate, emp.hoursWorked);
    let gross = grossPay(base, overtime);
    console.log(`${emp.name} : $${gross.toFixed(2)}`);
});


//Step 06 and 07: Process Payroll and loop through
function processPayroll(employee, base, overtime, gross, netPay){
    return {
        name: employee.name,
        base: base.toFixed(2),
        overtime: overtime.toFixed(2),
        gross: gross.toFixed(2),
        netPay: netPay.toFixed(2)
    };
}

console.log("=== Employee Payroll ===");
employees.forEach (emp => {
    let base = calculateBasePay(emp.hourlyRate, emp.hoursWorked);
    let overtime = calculateOvertimePay (emp.hourlyRate, emp.hoursWorked);
    let gross = (base + overtime)*0.15;
    let taxes = gross * 0.15;
    let netPay = gross - taxes;

    let payroll = processPayroll (emp, base, overtime, gross, netPay);
    console.log(payroll);
});

