// Extend the series of a chart to a new column of data in a spreadsheet.

// How do I make a chart take in a column that was added after the chart in a spreadsheet?

// Read the series formulas, move their end to column E and set them back to the chart.

let worksheet = Api.GetActiveSheet();
worksheet.GetRange("B1").SetValue(2014);
worksheet.GetRange("C1").SetValue(2015);
worksheet.GetRange("D1").SetValue(2016);
worksheet.GetRange("A2").SetValue("Projected Revenue");
worksheet.GetRange("A3").SetValue("Estimated Costs");
worksheet.GetRange("B2").SetValue(200);
worksheet.GetRange("B3").SetValue(250);
worksheet.GetRange("C2").SetValue(240);
worksheet.GetRange("C3").SetValue(260);
worksheet.GetRange("D2").SetValue(280);
worksheet.GetRange("D3").SetValue(280);
let chart = worksheet.AddChart("'Sheet1'!$A$1:$D$3", true, "ColumnClustered", 2, 100 * 36000, 70 * 36000, 0, 2 * 36000, 5, 3 * 36000);
worksheet.GetRange("E1").SetValue(2017);
worksheet.GetRange("E2").SetValue(320);
worksheet.GetRange("E3").SetValue(300);
let formulas = chart.GetSeriesFormulas();
for (let i = 0; i < formulas.length; i++) {
	chart.SetSeriaValues(formulas[i].values.replace("$D$", "$E$"), formulas[i].index);
}
chart.SetCatFormula(formulas[0].categories.replace("$D$", "$E$"));