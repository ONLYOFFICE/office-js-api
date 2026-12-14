// Add colored borders to cells that match a conditional formatting rule in a spreadsheet.

// How do I make matching cells show a border when a formatting condition is met in a spreadsheet?

// Highlight qualifying cells with edge lines through a conditional formatting rule in a spreadsheet.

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
condition1.SetFillColor(Api.RGB(255, 255, 0));

let borderColor = Api.RGB(255, 0, 0);
condition1.SetBorders("Top", "Thin", borderColor);
condition1.SetBorders("Bottom", "Thin", borderColor);

let bottomBorder = condition1.GetBorders().GetItem("Bottom");
worksheet.GetRange("C1").SetValue("Bottom border of the values greater than 200: " + bottomBorder.GetLineStyle() + ", " + bottomBorder.GetColor().GetHex());