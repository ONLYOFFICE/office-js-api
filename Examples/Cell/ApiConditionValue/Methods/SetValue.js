// Set the number at which a data bar reaches its full length in a spreadsheet.

// How do I set a fixed value for the maximum point of a data bar in a spreadsheet?

// Compare every number with the same target instead of the highest value of the range in a spreadsheet.

let worksheet = Api.GetActiveSheet();

worksheet.GetRange("A1").SetValue("Sales Data");
worksheet.GetRange("A2").SetValue(100);
worksheet.GetRange("A3").SetValue(250);
worksheet.GetRange("A4").SetValue(150);
worksheet.GetRange("A5").SetValue(300);
worksheet.GetRange("A6").SetValue(75);

let range = worksheet.GetRange("A2:A6");
range.GetFormatConditions().AddDatabar();

let dataBar = range.GetFormatConditions().GetItem(1);

let maxPoint = dataBar.GetMaxPoint();
maxPoint.SetType("xlConditionValueNumber");
maxPoint.SetValue(400);

worksheet.GetRange("C1").SetValue("Value:");
worksheet.GetRange("C2").SetValue(maxPoint.GetValue());