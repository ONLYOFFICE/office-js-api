// Define which portion of a table a formatting rule should apply to in a spreadsheet.

// How do I extend a conditional formatting rule to all values of a pivot table in a spreadsheet?

// Expand the reach of a highlight rule from two values to the whole data field of a pivot table in a spreadsheet.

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
let condition = formatConditions.Add("xlCellValue", "xlGreater", "200");
condition.SetFillColor(Api.RGB(255, 0, 0));

let scopeBefore = condition.GetScopeType();
condition.SetScopeType("xlDataFieldScope");
let scopeAfter = condition.GetScopeType();

pivotWorksheet.GetRange("D3").SetValue("Scope before: " + scopeBefore);
pivotWorksheet.GetRange("D4").SetValue("Scope after: " + scopeAfter);
pivotWorksheet.GetRange("D5").SetValue("Cells of the rule: " + condition.GetAppliesTo().GetAddress(false, false));