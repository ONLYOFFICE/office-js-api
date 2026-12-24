// Define the scope boundary for a unique values formatting rule in a spreadsheet.

// How do I specify what area of a pivot table a unique values formatting rule covers in a spreadsheet?

// Widen the scope a unique values rule uses when detecting entries in a pivot table in a spreadsheet.

let worksheet = Api.GetActiveSheet();

worksheet.GetRange("A1").SetValue("Region");
worksheet.GetRange("B1").SetValue("Sales");
worksheet.GetRange("A2").SetValue("East");
worksheet.GetRange("B2").SetValue(100);
worksheet.GetRange("A3").SetValue("West");
worksheet.GetRange("B3").SetValue(250);
worksheet.GetRange("A4").SetValue("North");
worksheet.GetRange("B4").SetValue(150);
worksheet.GetRange("A5").SetValue("South");
worksheet.GetRange("B5").SetValue(300);

let dataRange = Api.GetRange("'Sheet1'!$A$1:$B$5");
let pivotTable = Api.InsertPivotNewWorksheet(dataRange);
pivotTable.AddFields({ rows: "Region" });
pivotTable.AddDataField("Sales");

let pivotWorksheet = Api.GetActiveSheet();

let formatConditions = pivotWorksheet.GetRange("B4:B5").GetFormatConditions();
let uniqueValues = formatConditions.AddUniqueValues();
uniqueValues.SetFillColor(Api.RGB(144, 238, 144));

let scopeBefore = uniqueValues.GetScopeType();
uniqueValues.SetScopeType("xlDataFieldScope");
let scopeAfter = uniqueValues.GetScopeType();

pivotWorksheet.GetRange("D3").SetValue("Scope before: " + scopeBefore);
pivotWorksheet.GetRange("D4").SetValue("Scope after: " + scopeAfter);
pivotWorksheet.GetRange("D5").SetValue("Cells of the rule: " + uniqueValues.GetAppliesTo().GetAddress(false, false));