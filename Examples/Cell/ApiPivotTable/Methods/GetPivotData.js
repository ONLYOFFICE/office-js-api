// Extract a specific summarized value from a pivot table by field and item in a spreadsheet.

// The pivot table breaks down prices by region and style.

// Look up the total price for the East region across all styles.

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
report.AddFields({ rows: 'Region', columns: 'Style' });
report.AddDataField('Price');

let pivotWorksheet = Api.GetActiveSheet();
let pivotTable = pivotWorksheet.GetAllPivotTables()[0];
let range = pivotTable.GetPivotData('Price', ['Region', 'East']);
let found = range !== null;

pivotWorksheet.GetRange('A12').SetValue('East total');
pivotWorksheet.GetRange('B12').SetValue(found ? range.GetValue() : 'No match');
