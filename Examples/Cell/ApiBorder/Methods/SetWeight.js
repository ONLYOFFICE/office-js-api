// Set the weight of a range border in a spreadsheet.

// How do I make a border line thicker and keep its dashes in a spreadsheet?

// Draw a dashed bottom border, set the medium weight and display the line style of the border in a spreadsheet.

let worksheet = Api.GetActiveSheet();
let range = worksheet.GetRange("B3:D3");
range.SetBorders("Bottom", "Dashed", Api.RGB(255, 0, 0));
let bottomBorder = range.GetBorders().GetItem("Bottom");
bottomBorder.SetWeight("Medium");
worksheet.GetRange("F3").SetValue("Bottom border of B3:D3: " + bottomBorder.GetLineStyle());