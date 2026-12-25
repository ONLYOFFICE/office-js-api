// Read the number at which a data bar reaches its full length in a spreadsheet.

// How do I get the value of the maximum point of a data bar in a spreadsheet?

// Show the value of the maximum point in a cell in a spreadsheet.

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

dataBar.SetMaxPointType("xlConditionValueNumber");
dataBar.SetMaxPointValue(400);

let value = dataBar.GetMaxPoint().GetValue();

worksheet.GetRange("C1").SetValue("Value:");
worksheet.GetRange("C2").SetValue(value);