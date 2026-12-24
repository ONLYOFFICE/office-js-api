// Let the lower priority formatting rules be applied together with a fulfilled above average rule in a spreadsheet.

// How do I apply the other formatting rules to the above average cells in a spreadsheet?

// Add the number format of the second rule to the above average cells in a spreadsheet.

let worksheet = Api.GetActiveSheet();

worksheet.GetRange("A1").SetValue("Sales Data");
worksheet.GetRange("A2").SetValue(100);
worksheet.GetRange("A3").SetValue(250);
worksheet.GetRange("A4").SetValue(150);
worksheet.GetRange("A5").SetValue(300);
worksheet.GetRange("A6").SetValue(75);

let dataRange = worksheet.GetRange("A2:A6");
let formatConditions = dataRange.GetFormatConditions();

let aboveAverage = formatConditions.AddAboveAverage();
let condition = formatConditions.Add("xlCellValue", "xlGreater", "20");

aboveAverage.SetFillColor(Api.RGB(255, 255, 0));
aboveAverage.SetStopIfTrue(false);

condition.SetNumberFormat("0.00");

worksheet.GetRange("C1").SetValue("The above average cells get the number format of the second rule too");