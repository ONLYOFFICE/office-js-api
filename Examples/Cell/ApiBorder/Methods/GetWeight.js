// Get the weight of a range border in a spreadsheet.

// How do I check whether a border line is thin, medium or thick in a spreadsheet?

// Draw a medium dashed left border and display its weight in a spreadsheet.

let worksheet = Api.GetActiveSheet();
let range = worksheet.GetRange("B3:B6");
range.SetBorders("Left", "MediumDashed", Api.RGB(0, 112, 192));
let leftBorder = range.GetBorders().GetItem("Left");
worksheet.GetRange("D3").SetValue("Weight of the left border of B3:B6: " + leftBorder.GetWeight());