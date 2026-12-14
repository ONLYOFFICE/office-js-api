// Check whether the row and column headings are shown on a sheet in a spreadsheet.

// How do I find out if the row and column headers are turned on in a spreadsheet?

// Hide the headings and display the current heading setting of the sheet in a spreadsheet.

let worksheet = Api.GetActiveSheet();
worksheet.SetDisplayHeadings(false);
worksheet.GetRange("A1").SetValue("The sheet displays row/column headers: " + worksheet.GetDisplayHeadings());