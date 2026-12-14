// Get the borders of a table style element in a spreadsheet.

// How do I read the lines that a table style draws in a spreadsheet?

// Draw gray inside lines in the whole table element of a custom style and display their line style and color in a spreadsheet.

let workbook = Api.GetActiveWorkbook();
let customStyle = workbook.GetTableStyles().Add('GrayGrid');
let wholeTable = customStyle.GetTableStyleElements().GetItem('xlWholeTable');
wholeTable.SetBorders('InsideHorizontal', 'Thin', Api.RGB(191, 191, 191));

let insideBorder = wholeTable.GetBorders().GetItem('InsideHorizontal');
let worksheet = Api.GetActiveSheet();
worksheet.GetRange('A1').SetValue('Inside horizontal border: ' + insideBorder.GetLineStyle() + ', ' + insideBorder.GetColor().GetHex());