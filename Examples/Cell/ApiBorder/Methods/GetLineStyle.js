// Get the line style of a range border in a spreadsheet.

// How do I check whether a border is thin, thick, dashed or double in a spreadsheet?

// Draw a thick top border and a dashed bottom border, then display the line styles of the borders and null for an edge with different lines in a spreadsheet.

let worksheet = Api.GetActiveSheet();
let range = worksheet.GetRange("B3:D5");
range.SetBorders("Top", "Thick", Api.RGB(0, 0, 0));
range.SetBorders("Bottom", "MediumDashed", Api.RGB(0, 0, 0));
let borders = range.GetBorders();
worksheet.GetRange("F3").SetValue("Top border style of B3:D5: " + borders.GetItem("Top").GetLineStyle());
worksheet.GetRange("F4").SetValue("Left border style of B3:D5: " + borders.GetItem("Left").GetLineStyle());
worksheet.GetRange("F5").SetValue("Bottom border style of B3:D5: " + borders.GetItem("Bottom").GetLineStyle());
let widerTopBorder = worksheet.GetRange("B3:E5").GetBorders().GetItem("Top");
worksheet.GetRange("F6").SetValue("Top border style of B3:E5, where E3 has no top border: " + widerTopBorder.GetLineStyle());