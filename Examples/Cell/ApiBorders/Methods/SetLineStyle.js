// Set one line style to all the borders of a cell range in a spreadsheet.

// How do I draw a grid of lines around and inside a range at once in a spreadsheet?

// Draw a dotted grid on a range and display the line style of its inside vertical border in a spreadsheet.

let worksheet = Api.GetActiveSheet();
let range = worksheet.GetRange("B3:D6");
let borders = range.GetBorders();
borders.SetLineStyle("Dotted");
worksheet.GetRange("F3").SetValue("Inside vertical border of B3:D6: " + borders.GetItem("InsideVertical").GetLineStyle());