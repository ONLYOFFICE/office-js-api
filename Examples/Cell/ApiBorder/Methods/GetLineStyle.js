// Get the line style of a range border in a spreadsheet.

// How do I check whether a border is thin, thick, dashed or double in a spreadsheet?

// Draw a thick top border on a range and a dotted one on the next cell, then display the line style of each top border in a spreadsheet.

let worksheet = Api.GetActiveSheet();
worksheet.GetRange("B3:D5").SetBorders("Top", "Thick", Api.RGB(0, 0, 0));
worksheet.GetRange("E3").SetBorders("Top", "Dotted", Api.RGB(0, 0, 0));
let topBorder = worksheet.GetRange("B3:D5").GetBorders().GetItem("Top");
let widerTopBorder = worksheet.GetRange("B3:E5").GetBorders().GetItem("Top");
worksheet.GetRange("G3").SetValue("Top border style of B3:D5: " + topBorder.GetLineStyle());
worksheet.GetRange("G4").SetValue("Top border style of B3:E5, which is the style of B3: " + widerTopBorder.GetLineStyle());