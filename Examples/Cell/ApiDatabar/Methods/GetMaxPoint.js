// Get the condition that sets where the longest data bar ends in a spreadsheet.

// How do I find out which rule defines the upper end of a data bar in a spreadsheet?

// Read the type of the maximum point of a data bar and show it next to the data in a spreadsheet.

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

worksheet.GetRange("C1").SetValue("Maximum point type:");
worksheet.GetRange("C2").SetValue(maxPoint.GetType());