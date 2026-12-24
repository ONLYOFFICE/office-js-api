// Define which cells an icon set formatting rule applies to in a spreadsheet.

// How do I control the scope of an icon set rule so it targets all values of a pivot table in a spreadsheet?

// Expand the range of cells affected by an icon set rule from two values to the whole data field of a pivot table.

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
let iconCondition = formatConditions.AddIconSetCondition();

let scopeBefore = iconCondition.GetScopeType();
iconCondition.SetScopeType("xlDataFieldScope");
let scopeAfter = iconCondition.GetScopeType();

pivotWorksheet.GetRange("D3").SetValue("Scope before: " + scopeBefore);
pivotWorksheet.GetRange("D4").SetValue("Scope after: " + scopeAfter);
pivotWorksheet.GetRange("D5").SetValue("Cells of the rule: " + iconCondition.GetAppliesTo().GetAddress(false, false));