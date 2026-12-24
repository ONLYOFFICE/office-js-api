// Define which portion of the data a top 10 conditional formatting rule evaluates in a spreadsheet.

// How do I extend a top 10 rule from the selected values to all values of a pivot table in a spreadsheet?

// Widen the comparison area for a highlight rule by changing its scope in a spreadsheet.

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
let top10 = formatConditions.AddTop10();
top10.SetRank(2);
top10.SetFillColor(Api.RGB(255, 255, 0));

let scopeBefore = top10.GetScopeType();
top10.SetScopeType("xlDataFieldScope");
let scopeAfter = top10.GetScopeType();

pivotWorksheet.GetRange("D3").SetValue("Scope before: " + scopeBefore);
pivotWorksheet.GetRange("D4").SetValue("Scope after: " + scopeAfter);
pivotWorksheet.GetRange("D5").SetValue("Cells of the rule: " + top10.GetAppliesTo().GetAddress(false, false));