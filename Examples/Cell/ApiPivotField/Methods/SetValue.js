// Change a pivot table row label without editing the source data.

// The field label can change while the source data stays the same.

// Change the Style heading to Product style and display the result.

let worksheet = Api.GetActiveSheet();

worksheet.GetRange('B1').SetValue('Region');
worksheet.GetRange('C1').SetValue('Style');
worksheet.GetRange('D1').SetValue('Price');

worksheet.GetRange('B2').SetValue('East');
worksheet.GetRange('B3').SetValue('West');
worksheet.GetRange('B4').SetValue('East');
worksheet.GetRange('B5').SetValue('West');

worksheet.GetRange('C2').SetValue('Fancy');
worksheet.GetRange('C3').SetValue('Fancy');
worksheet.GetRange('C4').SetValue('Tee');
worksheet.GetRange('C5').SetValue('Tee');

worksheet.GetRange('D2').SetValue(42.5);
worksheet.GetRange('D3').SetValue(35.2);
worksheet.GetRange('D4').SetValue(12.3);
worksheet.GetRange('D5').SetValue(24.8);

let dataRef = worksheet.GetRange('B1:D5');
let report = Api.InsertPivotNewWorksheet(dataRef);
report.AddFields({ rows: ['Region', 'Style'] });
report.AddDataField('Price');
report.SetRowAxisLayout('Tabular');

let pivotWorksheet = Api.GetActiveSheet();
let pivotTable = pivotWorksheet.GetAllPivotTables()[0];
let pivotField = pivotTable.GetRowFields()[1];
let changed = pivotField.SetValue('Product style');

pivotWorksheet.GetRange('A12').SetValue('Name changed');
pivotWorksheet.GetRange('B12').SetValue(changed);
pivotWorksheet.GetRange('A13').SetValue('New name');
pivotWorksheet.GetRange('B13').SetValue(pivotField.GetValue());