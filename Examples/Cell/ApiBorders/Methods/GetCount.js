// Count the borders of a cell range in a spreadsheet.

// How do I find out how many border positions a range has in a spreadsheet?

// Read the number of borders of a range and display it in a spreadsheet.

let worksheet = Api.GetActiveSheet();
let borders = worksheet.GetRange("B3:D6").GetBorders();
worksheet.GetRange("F3").SetValue("Number of borders of B3:D6: " + borders.GetCount());