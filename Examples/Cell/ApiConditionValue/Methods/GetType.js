// Read how the maximum point of a data bar is calculated in a spreadsheet.

// How do I check whether the end of a data bar is a number, a percentage or the highest value in a spreadsheet?

// Show the condition value type of the maximum point in a cell in a spreadsheet.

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

let type = dataBar.GetMaxPoint().GetType();

worksheet.GetRange("C1").SetValue("Type:");
worksheet.GetRange("C2").SetValue(type);