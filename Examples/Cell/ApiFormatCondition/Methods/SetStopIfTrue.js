// Let the lower priority formatting rules be applied together with a fulfilled rule in a spreadsheet.

// How do I apply several conditional formatting rules to the same cells in a spreadsheet?

// Add the number format of the second rule to the cells which are already highlighted by the first one in a spreadsheet.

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
let condition2 = formatConditions.Add("xlCellValue", "xlGreater", "20");

condition1.SetFillColor(Api.RGB(255, 0, 0));
condition1.SetStopIfTrue(false);

condition2.SetFillColor(Api.RGB(0, 255, 0));
condition2.SetNumberFormat("0.00");

worksheet.GetRange("C1").SetValue("The cells greater than 200 get the number format of the second rule too");