// Get the borders that a conditional formatting rule draws in a spreadsheet.

// How do I read the border lines that a formatting condition adds to the cells it formats in a spreadsheet?

// Draw a thick red top border and a double blue bottom border with a rule, then display the style and color of each border of the rule in a spreadsheet.

let worksheet = Api.GetActiveSheet();

worksheet.GetRange("A1").SetValue("Sales Data");
worksheet.GetRange("A2").SetValue(100);
worksheet.GetRange("A3").SetValue(250);
worksheet.GetRange("A4").SetValue(150);
worksheet.GetRange("A5").SetValue(300);
worksheet.GetRange("A6").SetValue(75);

let dataRange = worksheet.GetRange("A2:A6");
let formatConditions = dataRange.GetFormatConditions();
let condition = formatConditions.Add("xlCellValue", "xlGreater", "200");
condition.SetBorders("Top", "Thick", Api.RGB(255, 0, 0));
condition.SetBorders("Bottom", "Double", Api.RGB(0, 112, 192));

let borders = condition.GetBorders();
let positions = ["Top", "Bottom", "Left", "Right"];
worksheet.GetRange("C1").SetValue("Borders of the rule for values greater than 200:");
for (let i = 0; i < positions.length; i++) {
    let border = borders.GetItem(positions[i]);
    let color = border.GetColor();
    worksheet.GetRange("C" + (i + 2)).SetValue(positions[i] + ": " + border.GetLineStyle() + (color ? ", " + color.GetHex() : ""));
}