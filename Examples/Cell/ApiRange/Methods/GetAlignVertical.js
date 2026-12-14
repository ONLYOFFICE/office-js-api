// Get the vertical alignment of a cell range in a spreadsheet.

// How do I check whether text sits at the top, middle or bottom of a cell in a spreadsheet?

// Read the vertical alignment set for a cell and display it in a spreadsheet.

let worksheet = Api.GetActiveSheet();
let range = worksheet.GetRange("A1");
range.SetValue("Text at the top");
range.SetRowHeight(40);
range.SetAlignVertical("top");
worksheet.GetRange("A3").SetValue("Vertical alignment of the cell A1: " + range.GetAlignVertical());