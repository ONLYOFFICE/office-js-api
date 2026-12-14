// Set the color of a range border in a spreadsheet.

// How do I color a border line of a range in a spreadsheet?

// Color the bottom border of a range green, which draws a thin line, and display the style and color of the border in a spreadsheet.

let worksheet = Api.GetActiveSheet();
let range = worksheet.GetRange("B3:D3");
let bottomBorder = range.GetBorders().GetItem("Bottom");
bottomBorder.SetColor(Api.RGB(0, 176, 80));
worksheet.GetRange("F3").SetValue("Bottom border of B3:D3: " + bottomBorder.GetLineStyle() + ", " + bottomBorder.GetColor().GetHex());