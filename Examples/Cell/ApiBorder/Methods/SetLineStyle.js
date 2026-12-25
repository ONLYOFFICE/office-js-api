// Set the line style of a range border in a spreadsheet.

// How do I change a border line from solid to dashed and keep its color in a spreadsheet?

// Draw a red top border, change its line style to dash-dot and display the style and color of the border in a spreadsheet.

let worksheet = Api.GetActiveSheet();
let range = worksheet.GetRange("B3:D3");
range.SetBorders("Top", "Thin", Api.RGB(255, 0, 0));
let topBorder = range.GetBorders().GetItem("Top");
topBorder.SetLineStyle("DashDot");
worksheet.GetRange("F3").SetValue("Top border of B3:D3: " + topBorder.GetLineStyle() + ", " + topBorder.GetColor().GetHex());