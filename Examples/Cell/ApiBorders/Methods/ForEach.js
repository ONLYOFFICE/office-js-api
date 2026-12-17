// Go through every border of a cell range in a spreadsheet.

// How do I read the line of each edge and diagonal of a range in a spreadsheet?

// Set two edges of a range, then display the line style of every border in order in a spreadsheet.

let worksheet = Api.GetActiveSheet();
let range = worksheet.GetRange("B3:D6");
range.SetBorders("Left", "Thick", Api.RGB(255, 0, 0));
range.SetBorders("Bottom", "Double", Api.RGB(0, 112, 192));
let lines = [];
range.GetBorders().ForEach(function (border) {
    lines.push(border.GetIndex() + ": " + border.GetLineStyle());
});
worksheet.GetRange("F3").SetValue("Borders of B3:D6: " + lines.join(", "));