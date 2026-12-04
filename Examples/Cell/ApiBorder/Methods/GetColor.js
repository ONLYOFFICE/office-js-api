// Get the color of a range border in a spreadsheet.

// How do I find out the color of a cell border in a spreadsheet?

// Draw an orange bottom border, fill a sample cell with the color of this border and display its hex code in a spreadsheet.

let worksheet = Api.GetActiveSheet();
let range = worksheet.GetRange("B3:D3");
range.SetBorders("Bottom", "Thick", Api.RGB(255, 111, 61));
let color = range.GetBorders().GetItem("Bottom").GetColor();
worksheet.GetRange("F3").SetFillColor(color);
worksheet.GetRange("G3").SetValue("Bottom border color of B3:D3: " + color.GetHex());