// Get one border of a cell range by its position in a spreadsheet.

// How do I read the left border or the inside lines of a range in a spreadsheet?

// Draw a left border and inside horizontal lines, then take each of them by its position and display its style and color in a spreadsheet.

let worksheet = Api.GetActiveSheet();
let range = worksheet.GetRange("B3:D6");
range.SetBorders("Left", "Thick", Api.RGB(0, 112, 192));
range.SetBorders("InsideHorizontal", "MediumDashed", Api.RGB(255, 0, 0));
let borders = range.GetBorders();
let leftBorder = borders.GetItem("Left");
let insideBorder = borders.GetItem("InsideHorizontal");
worksheet.GetRange("F3").SetValue("Left border of B3:D6: " + leftBorder.GetLineStyle() + ", " + leftBorder.GetColor().GetHex());
worksheet.GetRange("F4").SetValue("InsideHorizontal border of B3:D6: " + insideBorder.GetLineStyle() + ", " + insideBorder.GetColor().GetHex());