// Go through every border of a cell range in a spreadsheet.

// How do I read the lines on each side of the cells of a range in a spreadsheet?

// Draw a grid of thin lines on a range, then display the line style of each side of its cells and of each diagonal in a spreadsheet.

let worksheet = Api.GetActiveSheet();
let range = worksheet.GetRange("B3:D6");
range.SetBorders("All", "Thin", Api.RGB(0, 112, 192));
let lines = [];
range.GetBorders().ForEach(function (border) {
    lines.push(border.GetIndex() + ": " + border.GetLineStyle());
});
worksheet.GetRange("F3").SetValue("Borders of B3:D6: " + lines.join(", "));