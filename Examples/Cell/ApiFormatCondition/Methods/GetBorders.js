// Get the borders that a conditional formatting rule draws in a spreadsheet.

// How do I read the border lines that a formatting condition adds to the cells it formats in a spreadsheet?

// Draw a thin red top border with a rule, then display the style and color of this border of the rule in a spreadsheet.

let worksheet = Api.GetActiveSheet();

worksheet.GetRange("A1").SetValue("Sales Data");
worksheet.GetRange("A2").SetValue(100);
worksheet.GetRange("A3").SetValue(250);
worksheet.GetRange("A4").SetValue(150);
worksheet.GetRange("A5").SetValue(300);
worksheet.GetRange("A6").SetValue(75);

let dataRange = worksheet.GetRange("A2:A6");
let formatConditions = dataRange.GetFormatConditions();
let condition1 = formatConditions.Add("xlCellValue", "xlGreater", "200");
condition1.SetBorders("Top", "Thin", Api.RGB(255, 0, 0));

let topBorder = condition1.GetBorders().GetItem("Top");
worksheet.GetRange("C1").SetValue("Top border of the values greater than 200: " + topBorder.GetLineStyle() + ", " + topBorder.GetColor().GetHex());