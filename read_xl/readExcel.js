const XLSX = require("xlsx");

// Read the Excel file
const workbook = XLSX.readFile("users.xlsx");

// Get the first sheet name
const sheetName = workbook.SheetNames[0];

// Get the worksheet
const worksheet = workbook.Sheets[sheetName];

// Convert sheet to JSON
const data = XLSX.utils.sheet_to_json(worksheet);

console.log(data);