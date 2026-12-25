// Get the pivot table that a chart is linked to in a spreadsheet.

// How do I find out which pivot table a pivot chart shows in a spreadsheet?

// Create a pivot chart, get its pivot table and move a field to the columns so that the chart shows a series for each item.

let worksheet = Api.GetActiveSheet();
worksheet.GetRange("B1").SetValue("Region");
worksheet.GetRange("C1").SetValue("Style");
worksheet.GetRange("D1").SetValue("Price");
worksheet.GetRange("B2").SetValue("East");
worksheet.GetRange("B3").SetValue("West");
worksheet.GetRange("B4").SetValue("East");
worksheet.GetRange("B5").SetValue("West");
worksheet.GetRange("C2").SetValue("Fancy");
worksheet.GetRange("C3").SetValue("Fancy");
worksheet.GetRange("C4").SetValue("Tee");
worksheet.GetRange("C5").SetValue("Tee");
worksheet.GetRange("D2").SetValue(42.5);
worksheet.GetRange("D3").SetValue(35.2);
worksheet.GetRange("D4").SetValue(12.3);
worksheet.GetRange("D5").SetValue(24.8);
let pivotTable = Api.InsertPivotNewWorksheet(worksheet.GetRange("B1:D5"), "Report");
pivotTable.AddFields({ rows: ["Region", "Style"] });
pivotTable.AddDataField("Price");
let reportWorksheet = Api.GetSheet("Report");
let chart = reportWorksheet.AddChart("'Report'!$A$3", false, "ColumnClustered", 2, 130 * 36000, 80 * 36000, 5, 0, 2, 0);
let chartTable = chart.GetPivotTable();
chartTable.MoveField("Style", "Columns");
reportWorksheet.GetRange("A10").SetValue("The chart shows " + chartTable.GetName());