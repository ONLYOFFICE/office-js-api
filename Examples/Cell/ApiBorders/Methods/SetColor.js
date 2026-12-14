// Set one color to all the borders of a cell range in a spreadsheet.

// How do I recolor the whole grid of a range at once in a spreadsheet?

// Draw a thin grid on a range in blue and display the color of its top border in a spreadsheet.

let worksheet = Api.GetActiveSheet();
let range = worksheet.GetRange("B3:D6");
let borders = range.GetBorders();
borders.SetColor(Api.RGB(0, 112, 192));
worksheet.GetRange("F3").SetValue("Top border of B3:D6: " + borders.GetItem("Top").GetLineStyle() + ", " + borders.GetItem("Top").GetColor().GetHex());