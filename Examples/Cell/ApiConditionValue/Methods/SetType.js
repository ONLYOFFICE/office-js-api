// Calculate the maximum point of a data bar as a percentile in a spreadsheet.

// How do I change the way the end of a data bar is calculated in a spreadsheet?

// Keep one very large number from shortening all the other data bars in a spreadsheet.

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
maxPoint.SetType("xlConditionValuePercentile");
maxPoint.SetValue(80);

worksheet.GetRange("C1").SetValue("Type:");
worksheet.GetRange("C2").SetValue(maxPoint.GetType());