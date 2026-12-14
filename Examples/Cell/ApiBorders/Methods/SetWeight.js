// Set one weight to all the borders of a cell range in a spreadsheet.

// How do I make the whole grid of a range bolder in a spreadsheet?

// Draw a dashed grid on a range, make it medium and display the line style of its bottom border in a spreadsheet.

let worksheet = Api.GetActiveSheet();
let range = worksheet.GetRange("B3:D6");
let borders = range.GetBorders();
borders.SetLineStyle("Dashed");
borders.SetWeight("Medium");
worksheet.GetRange("F3").SetValue("Bottom border of B3:D6: " + borders.GetItem("Bottom").GetLineStyle());