// Give a pivot table value field a custom display label in a spreadsheet.

// The report summarizes prices by region and style.

// Change the heading for the sum of prices to Total price and check the new label.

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

let pivotWorksheet = Api.GetActiveSheet();
let pivotTable = pivotWorksheet.GetAllPivotTables()[0];
let dataField = pivotTable.GetDataFields(1);
let changed = dataField.SetCaption('Total price');

pivotWorksheet.GetRange('A12').SetValue('Name changed');
pivotWorksheet.GetRange('B12').SetValue(changed);
pivotWorksheet.GetRange('A13').SetValue('New name');
pivotWorksheet.GetRange('B13').SetValue(dataField.GetCaption());