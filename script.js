// ==========================================
// Assignment: Chapters 6 - 9 (Logic Engine)
// Developer: Iqra Khan
// ==========================================

// --- STEP 1: GREETING ---
var userName = prompt("System Access: Please enter your name", "Iqra Khan");
if (userName === null || userName === "") {
    userName = "Student";
}
alert("Welcome, " + userName + "!\nInitializing Chapters 6-9 Assignment...");

// --- STEP 2: ARITHMETIC TRACE (Chapter 6) ---
var a = 10;
var arithmeticOutput = "Result:\n";
arithmeticOutput += "The value of a is: " + a + "\n";
arithmeticOutput += "...........................................\n\n";

arithmeticOutput += "The value of ++a is: " + (++a) + "\n";
arithmeticOutput += "Now the value of a is: " + a + "\n\n";

arithmeticOutput += "The value of a++ is: " + (a++) + "\n";
arithmeticOutput += "Now the value of a is: " + a + "\n\n";

arithmeticOutput += "The value of --a is: " + (--a) + "\n";
arithmeticOutput += "Now the value of a is: " + a + "\n\n";

arithmeticOutput += "The value of a-- is: " + (a--) + "\n";
arithmeticOutput += "Now the value of a is: " + a;

document.getElementById('q1-output').innerText = arithmeticOutput;


// --- STEP 3: TABLE GENERATOR (Chapter 9 - Basic Concatenation) ---
var tableNum = prompt("Enter a number for the table:", 5);
if (tableNum === null || tableNum === "") {
    tableNum = 5; // Default value
}

document.getElementById('table-title').innerText = "Multiplication Table of " + tableNum;

// Miss ne loop nahi parhaya, isliye manual concatenation (Chapter 8 & 9 style)
var tContent = tableNum + " x 1 = " + (tableNum * 1) + "\n";
tContent += tableNum + " x 2 = " + (tableNum * 2) + "\n";
tContent += tableNum + " x 3 = " + (tableNum * 3) + "\n";
tContent += tableNum + " x 4 = " + (tableNum * 4) + "\n";
tContent += tableNum + " x 5 = " + (tableNum * 5) + "\n";
tContent += tableNum + " x 6 = " + (tableNum * 6) + "\n";
tContent += tableNum + " x 7 = " + (tableNum * 7) + "\n";
tContent += tableNum + " x 8 = " + (tableNum * 8) + "\n";
tContent += tableNum + " x 9 = " + (tableNum * 9) + "\n";
tContent += tableNum + " x 10 = " + (tableNum * 10);

document.getElementById('q5-output').innerText = tContent;


// --- STEP 4: MARKSHEET (Chapter 6 & 9) ---
var sub1 = prompt("Enter First Subject Name:", "English");
var sub2 = prompt("Enter Second Subject Name:", "Math");
var sub3 = prompt("Enter Third Subject Name:", "Science");

var totalMarksPerSub = 100;

var m1 = Number(prompt("Enter obtained marks for " + sub1, 75));
var m2 = Number(prompt("Enter obtained marks for " + sub2, 85));
var m3 = Number(prompt("Enter obtained marks for " + sub3, 90));

var totalObtained = m1 + m2 + m3;
var grandTotal = totalMarksPerSub * 3;
var percentage = (totalObtained / grandTotal) * 100;

// Dynamic Table Injection using Template Literals
var tableHTML = `
    <thead>
        <tr>
            <th>Subject</th>
            <th>Total Marks</th>
            <th>Obtained Marks</th>
            <th>Percentage</th>
        </tr>
    </thead>
    <tbody>
        <tr><td>${sub1}</td><td>100</td><td>${m1}</td><td>${m1}%</td></tr>
        <tr><td>${sub2}</td><td>100</td><td>${m2}</td><td>${m2}%</td></tr>
        <tr><td>${sub3}</td><td>100</td><td>${m3}</td><td>${m3}%</td></tr>
    </tbody>
    <tfoot>
        <tr style="font-weight: bold; background: rgba(0, 242, 254, 0.1);">
            <td>Total</td>
            <td>${grandTotal}</td>
            <td>${totalObtained}</td>
            <td>${percentage.toFixed(2)}%</td>
        </tr>
    </tfoot>
`;

document.getElementById('marks-table').innerHTML = tableHTML;

// --- STEP 5: SIMPLE CONSOLE LOG ---
console.log("Assignment Chapters 6-9 Loaded.");
console.log("Developer: Iqra Khan");