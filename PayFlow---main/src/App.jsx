import React, { useState } from "react";
import "./App.css";

// =========================
// EMBEDDED JSON DATA
// =========================
const employeeData = [
  { "Date of Payment": "30-Nov-22", "Employee": "Rachel", "State": "Michigan", "Regular": 152, "Paid Time Off": null, "Overtime": 6, "Nontaxable Income": "$105" },
  { "Date of Payment": "30-Nov-22", "Employee": "Ross", "State": "Michigan", "Regular": 152, "Paid Time Off": null, "Overtime": 9, "Nontaxable Income": "$170" },
  { "Date of Payment": "30-Nov-22", "Employee": "Joey", "State": "Colorado", "Regular": 144, "Paid Time Off": 10, "Overtime": null, "Nontaxable Income": "$30" },
  { "Date of Payment": "30-Nov-22", "Employee": "Chandler", "State": "Indiana", "Regular": 140, "Paid Time Off": 5, "Overtime": null, "Nontaxable Income": "$30" },
  { "Date of Payment": "30-Nov-22", "Employee": "Monica", "State": "Michigan", "Regular": 152, "Paid Time Off": null, "Overtime": 12, "Nontaxable Income": "$250" },
  { "Date of Payment": "30-Nov-22", "Employee": "Phoebe", "State": "Illinois", "Regular": 141, "Paid Time Off": null, "Overtime": null, "Nontaxable Income": "$30" },
  { "Date of Payment": "1-Dec-22", "Employee": "Ben", "State": "Illinois", "Regular": 127, "Paid Time Off": null, "Overtime": null, "Nontaxable Income": "$30" },
  { "Date of Payment": "1-Dec-22", "Employee": "Adam", "State": "Indiana", "Regular": 99, "Paid Time Off": 8, "Overtime": null, "Nontaxable Income": "$30" },
  { "Date of Payment": "1-Dec-22", "Employee": "Rowan", "State": "Colorado", "Regular": 124, "Paid Time Off": null, "Overtime": null, "Nontaxable Income": "$30" },
  { "Date of Payment": "1-Dec-22", "Employee": "Ellie", "State": "Illinois", "Regular": 141, "Paid Time Off": 4, "Overtime": null, "Nontaxable Income": "$30" },
  { "Date of Payment": "1-Dec-22", "Employee": "Britt", "State": "Michigan", "Regular": 144, "Paid Time Off": null, "Overtime": null, "Nontaxable Income": "$30" },
  { "Date of Payment": "1-Dec-22", "Employee": "Alan", "State": "Illinois", "Regular": 152, "Paid Time Off": null, "Overtime": 5, "Nontaxable Income": "$100" },
  { "Date of Payment": "1-Dec-22", "Employee": "Hamish", "State": "Michigan", "Regular": 121, "Paid Time Off": 10, "Overtime": null, "Nontaxable Income": "$30" },
  { "Date of Payment": "1-Dec-22", "Employee": "Byron", "State": "Colorado", "Regular": 120, "Paid Time Off": null, "Overtime": null, "Nontaxable Income": "$30" },
  { "Date of Payment": "1-Dec-22", "Employee": "Bettjeman", "State": "Utah", "Regular": 87, "Paid Time Off": 10, "Overtime": null, "Nontaxable Income": "$30" },
  { "Date of Payment": "2-Dec-22", "Employee": "Harwood", "State": "Colorado", "Regular": 138, "Paid Time Off": null, "Overtime": null, "Nontaxable Income": "$30" },
  { "Date of Payment": "2-Dec-22", "Employee": "Clark", "State": "Utah", "Regular": 101, "Paid Time Off": 8, "Overtime": null, "Nontaxable Income": "$30" },
  { "Date of Payment": "2-Dec-22", "Employee": "Morrison", "State": "Indiana", "Regular": 120, "Paid Time Off": null, "Overtime": null, "Nontaxable Income": "$30" },
  { "Date of Payment": "2-Dec-22", "Employee": "Parkinson", "State": "Utah", "Regular": 85, "Paid Time Off": 6, "Overtime": null, "Nontaxable Income": "$30" },
  { "Date of Payment": "2-Dec-22", "Employee": "Coll", "State": "Colorado", "Regular": 140, "Paid Time Off": null, "Overtime": null, "Nontaxable Income": "$30" }
];

const rossTimeLogs = [
  { "Date": "1-Dec-22", "Enter Time": "8:20 AM", "Exit Time": "5:15 PM" },
  { "Date": "2-Dec-22", "Enter Time": "8:00 AM", "Exit Time": "5:25 PM" },
  { "Date": "5-Dec-22", "Enter Time": "9:10 AM", "Exit Time": "5:00 PM" },
  { "Date": "6-Dec-22", "Enter Time": "9:15 AM", "Exit Time": "5:30 PM" },
  { "Date": "7-Dec-22", "Enter Time": "9:20 AM", "Exit Time": "6:10 PM" },
  { "Date": "8-Dec-22", "Enter Time": "9:30 AM", "Exit Time": "5:45 PM" },
  { "Date": "9-Dec-22", "Enter Time": "10:00 AM", "Exit Time": "5:20 PM" },
  { "Date": "12-Dec-22", "Enter Time": "9:00 AM", "Exit Time": "6:30 PM" },
  { "Date": "13-Dec-22", "Enter Time": "8:45 AM", "Exit Time": "5:15 PM" },
  { "Date": "14-Dec-22", "Enter Time": "10:30 AM", "Exit Time": "6:45 PM" },
  { "Date": "15-Dec-22", "Enter Time": "8:00 AM", "Exit Time": "4:00 PM" },
  { "Date": "16-Dec-22", "Enter Time": "10:00 AM", "Exit Time": "5:11 PM" },
  { "Date": "19-Dec-22", "Enter Time": "8:55 AM", "Exit Time": "4:32 PM" },
  { "Date": "20-Dec-22", "Enter Time": "9:42 AM", "Exit Time": "5:22 PM" },
  { "Date": "21-Dec-22", "Enter Time": "10:00 AM", "Exit Time": "6:25 PM" },
  { "Date": "22-Dec-22", "Enter Time": "9:55 AM", "Exit Time": "5:49 PM" },
  { "Date": "23-Dec-22", "Enter Time": "8:42 AM", "Exit Time": "4:52 PM" },
  { "Date": "27-Dec-22", "Enter Time": "8:45 AM", "Exit Time": "5:49 PM" },
  { "Date": "28-Dec-22", "Enter Time": "9:25 AM", "Exit Time": "6:02 PM" },
  { "Date": "29-Dec-22", "Enter Time": "10:03 AM", "Exit Time": "6:05 PM" },
  { "Date": "30-Dec-22", "Enter Time": "11:05 AM", "Exit Time": "5:55 PM" }
];

const stateTaxRates = { Michigan: 4.25, Colorado: 4.4, Indiana: 3.23, Illinois: 4.95, Utah: 4.85 };

function App() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [selectedMenu, setSelectedMenu] = useState(null);

  // =========================
  // MENU 1 - GROSS PAY
  // =========================
  const [employeeName, setEmployeeName] = useState("");
  const [employeeId, setEmployeeId] = useState("");
  const [regularHours, setRegularHours] = useState("");
  const [hourlyPay, setHourlyPay] = useState("");
  const [ptoHours, setPtoHours] = useState("");
  const [overtimeHours, setOvertimeHours] = useState("");
  const [nonTaxableIncome, setNonTaxableIncome] = useState("");
  const [grossResult, setGrossResult] = useState(null);

  // =========================
  // MENU 2 - TAX
  // =========================
  const [taxGrossPay, setTaxGrossPay] = useState("");
  const [taxRate, setTaxRate] = useState("");
  const [taxResult, setTaxResult] = useState(null);

  // =========================
  // MENU 3 - NET PAY
  // =========================
  const [netGrossPay, setNetGrossPay] = useState("");
  const [netTaxAmount, setNetTaxAmount] = useState("");
  const [netResult, setNetResult] = useState(null);

  // =========================
  // MENU 4 - WORKING HOURS
  // =========================
  const [entryTime, setEntryTime] = useState("");
  const [exitTime, setExitTime] = useState("");
  const [workingHoursResult, setWorkingHoursResult] = useState(null);

  // =========================
  // MENU 5 - MONTHLY PAY
  // =========================
  const [monthlyHourlyRate, setMonthlyHourlyRate] = useState("");
  const [monthlyResult, setMonthlyResult] = useState(null);

  const menuOptions = [
    { id: 1, title: "Find the Gross Pay", description: "Calculate the employee's gross pay." },
    { id: 2, title: "Calculate the Tax Deduction Amount", description: "Calculate the tax deduction amount." },
    { id: 3, title: "Find the Net Pay", description: "Calculate the employee's net pay after deductions." },
    { id: 4, title: "Calculate Working Hours", description: "Calculate worked time, late entry, and overtime." },
    { id: 5, title: "Calculate the Monthly Pay of an Employee", description: "Calculate the employee's monthly pay with penalties and flat tax." },
  ];

  // =========================
  // MENU NAVIGATION
  // =========================
  const handleMenuClick = (id) => {
    setSelectedMenu(id);
    resetResults();
  };

  const handleBack = () => {
    setSelectedMenu(null);
    resetResults();
  };

  const handleGetStarted = () => {
    setShowWelcome(false);
  };

  const handleBackToWelcome = () => {
    setSelectedMenu(null);
    resetResults();
    setShowWelcome(true);
  };

  const resetResults = () => {
    setGrossResult(null);
    setTaxResult(null);
    setNetResult(null);
    setWorkingHoursResult(null);
    setMonthlyResult(null);
  };

  // Helper to parse HH:MM string from time input to decimal hours
  const parseTime = (timeStr) => {
    if (!timeStr) return 0;
    const [hours, minutes] = timeStr.split(":").map(Number);
    return hours + minutes / 60;
  };

  // Helper to convert JSON "8:20 AM" to HTML5 input "08:20"
  const convertTo24Hour = (time12h) => {
    if (!time12h) return "";
    const [time, modifier] = time12h.split(' ');
    let [hours, minutes] = time.split(':');
    if (hours === '12') hours = '00';
    if (modifier === 'PM') hours = (parseInt(hours, 10) + 12).toString();
    return `${hours.padStart(2, '0')}:${minutes}`;
  };

  // =========================
  // DROPDOWN AUTO-FILL HANDLERS
  // =========================
  const handleEmployeeSelect = (e) => {
    const emp = employeeData.find(item => item.Employee === e.target.value);
    if (emp) {
      setEmployeeName(emp.Employee);
      setRegularHours(emp.Regular || 0);
      setPtoHours(emp["Paid Time Off"] || 0);
      setOvertimeHours(emp.Overtime || 0);
      // Remove symbols to get raw number
      const nontax = emp["Nontaxable Income"] ? Number(emp["Nontaxable Income"].replace(/[^0-9.-]+/g, "")) : 0;
      setNonTaxableIncome(nontax);
    }
  };

  const handleTaxStateSelect = (e) => {
    const emp = employeeData.find(item => item.Employee === e.target.value);
    if (emp) {
      setTaxRate(stateTaxRates[emp.State] || 0);
    }
  };

  const handleLogSelect = (e) => {
    const log = rossTimeLogs.find(item => item.Date === e.target.value);
    if (log) {
      setEntryTime(convertTo24Hour(log["Enter Time"]));
      setExitTime(convertTo24Hour(log["Exit Time"]));
    }
  };

  // =========================
  // CALCULATIONS
  // =========================
  const calculateGrossPay = () => {
    const regular = Number(regularHours) || 0;
    const hourly = Number(hourlyPay) || 0;
    const pto = Number(ptoHours) || 0;
    const overtime = Number(overtimeHours) || 0;
    const nonTaxable = Number(nonTaxableIncome) || 0;

    if (!employeeName || hourly <= 0) {
      alert("Please enter the employee name and a valid hourly pay.");
      return;
    }

    const regularPay = regular * hourly;
    const ptoPay = pto * hourly;
    const overtimePay = overtime * hourly * 1.25;
    const grossPay = regularPay + ptoPay + overtimePay + nonTaxable;

    setGrossResult({ regularPay, ptoPay, overtimePay, nonTaxable, grossPay });
  };

  const calculateTax = () => {
    const gross = Number(taxGrossPay);
    const rate = Number(taxRate);

    if (gross <= 0 || rate < 0) {
      alert("Please enter a valid gross pay and tax rate.");
      return;
    }

    const tax = gross * (rate / 100);
    setTaxResult(tax);
  };

  const calculateNetPay = () => {
    const gross = Number(netGrossPay);
    const tax = Number(netTaxAmount);

    if (gross <= 0 || tax < 0 || tax > gross) {
      alert("Please enter valid gross pay and tax amounts.");
      return;
    }

    setNetResult(gross - tax);
  };

  const calculateWorkingHours = () => {
    if (!entryTime || !exitTime) {
      alert("Please enter both entry and exit times.");
      return;
    }

    const entry = parseTime(entryTime);
    const exit = parseTime(exitTime);

    const workedHours = Math.max(0, exit - entry);
    const lateHours = Math.max(0, entry - 8.0); // 8:00 AM standard
    const overtimeHours = Math.max(0, workedHours - 8.0);

    setWorkingHoursResult({ workedHours, lateHours, overtimeHours });
  };

  // Iterates the entire Ross JSON array
  const calculateFullMonth = () => {
    const rate = Number(monthlyHourlyRate);
    if (rate <= 0) {
      alert("Please enter a valid hourly rate.");
      return;
    }

    let totalMonthlyNet = 0;
    let totalMonthlyGross = 0;

    rossTimeLogs.forEach(log => {
      const entry = parseTime(convertTo24Hour(log["Enter Time"]));
      const exit = parseTime(convertTo24Hour(log["Exit Time"]));

      const workedHours = Math.max(0, exit - entry);
      const regularHours = Math.min(workedHours, 8.0);
      const overtimeHours = Math.max(0, workedHours - 8.0);

      let dailyGross = (regularHours * rate) + (overtimeHours * rate * 1.25);

      if (entry > 10.0) {
        dailyGross *= 0.90; // 10% penalty
      }

      totalMonthlyGross += dailyGross;
      totalMonthlyNet += (dailyGross * 0.88); // Flat 12% tax
    });

    setMonthlyResult({ 
      avgDailyGross: totalMonthlyGross / rossTimeLogs.length, 
      avgDailyNet: totalMonthlyNet / rossTimeLogs.length, 
      totalMonthly: totalMonthlyNet, 
      days: rossTimeLogs.length 
    });
  };

  // =========================
  // RENDER HELPERS
  // =========================
  const renderHeader = (title, description) => (
    <>
      <div className="brand">
        <span className="brand-icon">💼</span>
        <h1>PayFlow</h1>
      </div>
      <p className="subtitle">Payroll Management System</p>
      <h2>{title}</h2>
      <div className="title-line">
        <span></span><i></i><i></i><i></i><span></span>
      </div>
      <p className="description">{description}</p>
    </>
  );

  // =========================
  // MENU PAGES
  // =========================

  if (selectedMenu === 1) {
    return (
      <div className="app-shell">
        <main className="dashboard-panel">
          <div className="content-panel">
            {renderHeader("Find the Gross Pay", "Select an employee to auto-fill or enter details manually.")}
            
            <div className="payroll-form">
              <div className="form-group dropdown-group">
                <label>📋 Select Employee (from Data)</label>
                <select onChange={handleEmployeeSelect} defaultValue="">
                  <option value="" disabled>-- Choose an Employee --</option>
                  {employeeData.map((emp, i) => (
                    <option key={i} value={emp.Employee}>{emp.Employee} ({emp.State})</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>👤 Employee Name</label>
                <input type="text" placeholder="Enter employee name" value={employeeName} onChange={(e) => setEmployeeName(e.target.value)} />
              </div>
              <div className="form-group">
                <label>🪪 Employee ID (Optional)</label>
                <input type="text" placeholder="Enter employee ID" value={employeeId} onChange={(e) => setEmployeeId(e.target.value)} />
              </div>
              <div className="form-group">
                <label>💵 Hourly Pay</label>
                <input type="number" placeholder="Enter hourly pay (e.g. 15)" value={hourlyPay} onChange={(e) => setHourlyPay(e.target.value)} />
              </div>
              <div className="form-group">
                <label>⏱️ Regular Hours</label>
                <input type="number" placeholder="Enter regular hours" value={regularHours} onChange={(e) => setRegularHours(e.target.value)} />
              </div>
              <div className="form-group">
                <label>🏖️ Paid Time Off</label>
                <input type="number" placeholder="Enter PTO hours" value={ptoHours} onChange={(e) => setPtoHours(e.target.value)} />
              </div>
              <div className="form-group">
                <label>⏰ Overtime Hours</label>
                <input type="number" placeholder="Enter overtime hours" value={overtimeHours} onChange={(e) => setOvertimeHours(e.target.value)} />
              </div>
              <div className="form-group">
                <label>💰 Non-taxable Income</label>
                <input type="number" placeholder="Enter non-taxable income" value={nonTaxableIncome} onChange={(e) => setNonTaxableIncome(e.target.value)} />
              </div>
              <button className="calculate-button" onClick={calculateGrossPay}>🧮 Calculate Gross Pay</button>
            </div>

            {grossResult && (
              <div className="payroll-summary">
                <h2>Gross Pay Summary</h2>
                <div className="title-line"><span></span><i></i><i></i><i></i><span></span></div>
                <div className="employee-info">
                  <div><span className="summary-icon">👤</span><div><small>Employee Name</small><strong>{employeeName}</strong></div></div>
                  {employeeId && <div><span className="summary-icon">🪪</span><div><small>Employee ID</small><strong>{employeeId}</strong></div></div>}
                </div>
                <div className="summary-cards">
                  <div className="summary-card gross"><span>💵</span><div><small>Regular Pay</small><strong>₱{grossResult.regularPay.toLocaleString("en-PH", { minimumFractionDigits: 2 })}</strong></div></div>
                  <div className="summary-card gross"><span>🏖️</span><div><small>PTO Pay</small><strong>₱{grossResult.ptoPay.toLocaleString("en-PH", { minimumFractionDigits: 2 })}</strong></div></div>
                  <div className="summary-card gross"><span>⏰</span><div><small>Overtime Pay</small><strong>₱{grossResult.overtimePay.toLocaleString("en-PH", { minimumFractionDigits: 2 })}</strong></div></div>
                  <div className="summary-card net"><span>💰</span><div><small>Gross Pay</small><strong>₱{grossResult.grossPay.toLocaleString("en-PH", { minimumFractionDigits: 2 })}</strong></div></div>
                </div>
              </div>
            )}
            <button className="back-button" onClick={handleBack}>← Back to Main Menu</button>
          </div>
        </main>
      </div>
    );
  }

  if (selectedMenu === 2) {
    return (
      <div className="app-shell">
        <main className="dashboard-panel">
          <div className="content-panel">
            {renderHeader("Tax Deduction Amount", "Select an employee to auto-fill their State Tax Rate.")}
            
            <div className="payroll-form">
              <div className="form-group dropdown-group">
                <label>📋 Select Employee (Auto-fill Tax Rate)</label>
                <select onChange={handleTaxStateSelect} defaultValue="">
                  <option value="" disabled>-- Choose an Employee --</option>
                  {employeeData.map((emp, i) => (
                    <option key={i} value={emp.Employee}>{emp.Employee} ({emp.State})</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>💵 Gross Pay</label>
                <input type="number" placeholder="Enter gross pay" value={taxGrossPay} onChange={(e) => setTaxGrossPay(e.target.value)} />
              </div>
              <div className="form-group">
                <label>📊 Tax Rate (%)</label>
                <input type="number" placeholder="Enter tax rate" value={taxRate} onChange={(e) => setTaxRate(e.target.value)} />
              </div>
              <button className="calculate-button" onClick={calculateTax}>🧮 Calculate Tax Deduction</button>
            </div>

            {taxResult !== null && (
              <div className="payroll-summary">
                <h2>Tax Calculation Result</h2>
                <div className="title-line"><span></span><i></i><i></i><i></i><span></span></div>
                <div className="summary-cards">
                  <div className="summary-card gross"><span>💵</span><div><small>Gross Pay</small><strong>₱{Number(taxGrossPay).toLocaleString("en-PH", { minimumFractionDigits: 2 })}</strong></div></div>
                  <div className="summary-card deduction"><span>➖</span><div><small>Tax Rate</small><strong>{taxRate}%</strong></div></div>
                  <div className="summary-card deduction"><span>🧾</span><div><small>Tax Deduction</small><strong>₱{taxResult.toLocaleString("en-PH", { minimumFractionDigits: 2 })}</strong></div></div>
                </div>
              </div>
            )}
            <button className="back-button" onClick={handleBack}>← Back to Main Menu</button>
          </div>
        </main>
      </div>
    );
  }

  if (selectedMenu === 3) {
    return (
      <div className="app-shell">
        <main className="dashboard-panel">
          <div className="content-panel">
            {renderHeader("Find the Net Pay", "Subtract total deductions from the gross pay.")}
            
            <div className="payroll-form">
              <div className="form-group">
                <label>💵 Gross Pay</label>
                <input type="number" placeholder="Enter gross pay" value={netGrossPay} onChange={(e) => setNetGrossPay(e.target.value)} />
              </div>
              <div className="form-group">
                <label>🧾 Total Tax Deduction</label>
                <input type="number" placeholder="Enter tax deduction" value={netTaxAmount} onChange={(e) => setNetTaxAmount(e.target.value)} />
              </div>
              <button className="calculate-button" onClick={calculateNetPay}>🧮 Calculate Net Pay</button>
            </div>

            {netResult !== null && (
              <div className="payroll-summary">
                <h2>Net Pay Result</h2>
                <div className="title-line"><span></span><i></i><i></i><i></i><span></span></div>
                <div className="summary-cards">
                  <div className="summary-card gross"><span>💵</span><div><small>Gross Pay</small><strong>₱{Number(netGrossPay).toLocaleString("en-PH", { minimumFractionDigits: 2 })}</strong></div></div>
                  <div className="summary-card deduction"><span>🧾</span><div><small>Deductions</small><strong>₱{Number(netTaxAmount).toLocaleString("en-PH", { minimumFractionDigits: 2 })}</strong></div></div>
                  <div className="summary-card net"><span>💰</span><div><small>Final Net Pay</small><strong>₱{netResult.toLocaleString("en-PH", { minimumFractionDigits: 2 })}</strong></div></div>
                </div>
              </div>
            )}
            <button className="back-button" onClick={handleBack}>← Back to Main Menu</button>
          </div>
        </main>
      </div>
    );
  }

  if (selectedMenu === 4) {
    return (
      <div className="app-shell">
        <main className="dashboard-panel">
          <div className="content-panel">
            {renderHeader("Calculate Working Hours", "Select a shift from the log or input custom hours.")}
            
            <div className="payroll-form">
              <div className="form-group dropdown-group">
                <label>📅 Select Date (Ross Johnson Log)</label>
                <select onChange={handleLogSelect} defaultValue="">
                  <option value="" disabled>-- Choose a Date --</option>
                  {rossTimeLogs.map((log, i) => (
                    <option key={i} value={log.Date}>{log.Date} (Auto-fill)</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>🟢 Entry Time</label>
                <input type="time" value={entryTime} onChange={(e) => setEntryTime(e.target.value)} />
              </div>
              <div className="form-group">
                <label>🔴 Exit Time</label>
                <input type="time" value={exitTime} onChange={(e) => setExitTime(e.target.value)} />
              </div>
              <button className="calculate-button" onClick={calculateWorkingHours}>🧮 Calculate Hours</button>
            </div>

            {workingHoursResult !== null && (
              <div className="payroll-summary">
                <h2>Time Log Summary</h2>
                <div className="title-line"><span></span><i></i><i></i><i></i><span></span></div>
                <div className="summary-cards">
                  <div className="summary-card gross"><span>⏱️</span><div><small>Total Worked</small><strong>{workingHoursResult.workedHours.toFixed(2)} hrs</strong></div></div>
                  <div className="summary-card deduction"><span>⚠️</span><div><small>Late Entry</small><strong>{workingHoursResult.lateHours.toFixed(2)} hrs</strong></div></div>
                  <div className="summary-card net"><span>⏰</span><div><small>Overtime</small><strong>{workingHoursResult.overtimeHours.toFixed(2)} hrs</strong></div></div>
                </div>
              </div>
            )}
            <button className="back-button" onClick={handleBack}>← Back to Main Menu</button>
          </div>
        </main>
      </div>
    );
  }

  if (selectedMenu === 5) {
    return (
      <div className="app-shell">
        <main className="dashboard-panel">
          <div className="content-panel">
            {renderHeader("Calculate Monthly Pay", "Batch calculates Ross Johnson's entire December log from the database.")}
            
            <div className="payroll-form">
              <div className="form-group">
                <label>💵 Hourly Rate (For Calculation)</label>
                <input type="number" placeholder="Enter hourly rate" value={monthlyHourlyRate} onChange={(e) => setMonthlyHourlyRate(e.target.value)} />
              </div>
              
              <button className="calculate-button" onClick={calculateFullMonth}>🧮 Calculate Full Month Database</button>
            </div>

            {monthlyResult !== null && (
              <div className="payroll-summary">
                <h2>Monthly Salary Report</h2>
                <div className="title-line"><span></span><i></i><i></i><i></i><span></span></div>
                <div className="summary-cards">
                  <div className="summary-card gross"><span>💵</span><div><small>Avg Daily Gross</small><strong>₱{monthlyResult.avgDailyGross.toLocaleString("en-PH", { minimumFractionDigits: 2 })}</strong></div></div>
                  <div className="summary-card deduction"><span>🧾</span><div><small>Avg Daily Net (12% Tax)</small><strong>₱{monthlyResult.avgDailyNet.toLocaleString("en-PH", { minimumFractionDigits: 2 })}</strong></div></div>
                  <div className="summary-card gross"><span>📅</span><div><small>Logs Processed</small><strong>{monthlyResult.days} Days</strong></div></div>
                  <div className="summary-card net"><span>💰</span><div><small>Total Monthly Net Pay</small><strong>₱{monthlyResult.totalMonthly.toLocaleString("en-PH", { minimumFractionDigits: 2 })}</strong></div></div>
                </div>
              </div>
            )}
            <button className="back-button" onClick={handleBack}>← Back to Main Menu</button>
          </div>
        </main>
      </div>
    );
  }

  // =========================
  // MAIN MENU
  // =========================
  if (showWelcome) {
    return (
      <div className="app-shell welcome-shell">
        <main className="dashboard-panel">
          <div className="content-panel welcome-panel">
            <div className="brand">
              <span className="brand-icon">💼</span>
              <h1>PayFlow</h1>
            </div>
            <p className="subtitle">Payroll Management System</p>

            <h2>Welcome to your simpler payroll workspace.</h2>
            <p className="welcome-copy">
              Calculate gross pay, tax deductions, net pay, working hours, and monthly salaries in one place.
            </p>

            <button className="welcome-button" onClick={handleGetStarted}>
              Get started <span aria-hidden="true">→</span>
            </button>

            <div className="welcome-details" aria-label="PayFlow features">
              <span>5 payroll tools</span>
              <span>Employee data included</span>
              <span>Instant calculations</span>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="app-shell menu-shell">
      <main className="dashboard-panel">
        <div className="content-panel">
          
          <h3 className="menu-title">Main Menu</h3>
          <p className="instruction">Please choose the operation you want to perform:</p>

          <div className="menu-list">
            {menuOptions.map((option) => (
              <button key={option.id} className="menu-item" onClick={() => handleMenuClick(option.id)}>
                <span className="menu-number">{option.id}</span>
                <span>{option.title}</span>
                <span className="arrow">→</span>
              </button>
            ))}
          </div>

          <button className="exit-button" onClick={handleBackToWelcome}>← Back</button>
        </div>
      </main>
    </div>
  );
}

export default App;