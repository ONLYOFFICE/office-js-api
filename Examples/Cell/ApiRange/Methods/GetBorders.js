// Get the borders of a cell range in a spreadsheet.

// How do I read which border lines are drawn around a range in a spreadsheet?

// Draw a thick red top border on a range and display the style and color of this border in a spreadsheet.

let worksheet = Api.GetActiveSheet();
let range = worksheet.GetRange("B3:D6");
range.SetBorders("Top", "Thick", Api.RGB(255, 0, 0));
let topBorder = range.GetBorders().GetItem("Top");
worksheet.GetRange("F3").SetValue("Top border of B3:D6: " + topBorder.GetLineStyle() + ", " + topBorder.GetColor().GetHex());