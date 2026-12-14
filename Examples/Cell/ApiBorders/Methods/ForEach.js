// Go through every border of a cell range in a spreadsheet.

// How do I run the same action on each edge and inside line of a range in a spreadsheet?

// Give every border of a range a dashed line of its own color, then display the borders in order in a spreadsheet.

let worksheet = Api.GetActiveSheet();
let range = worksheet.GetRange("B3:D6");
let colors = [Api.RGB(255, 0, 0), Api.RGB(0, 176, 80), Api.RGB(0, 112, 192), Api.RGB(255, 192, 0), Api.RGB(112, 48, 160), Api.RGB(128, 128, 128)];
let names = [];
range.GetBorders().ForEach(function (border) {
    border.SetColor(colors[names.length]);
    border.SetLineStyle("Dashed");
    names.push(border.GetIndex());
});
worksheet.GetRange("F3").SetValue("Borders of B3:D6: " + names.join(", "));