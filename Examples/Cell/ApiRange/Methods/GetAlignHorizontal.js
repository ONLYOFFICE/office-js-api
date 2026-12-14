// Get the horizontal alignment of a cell range in a spreadsheet.

// How do I check whether text in a cell is aligned to the left, right or center in a spreadsheet?

// Leave one cell with the default alignment, align another cell to the right and display the alignment of both cells in a spreadsheet.

let worksheet = Api.GetActiveSheet();
worksheet.GetRange("A1").SetColumnWidth(30);
let defaultCell = worksheet.GetRange("A1");
defaultCell.SetValue("Default alignment");
let rightCell = worksheet.GetRange("A2");
rightCell.SetValue("Aligned to the right");
rightCell.SetAlignHorizontal("right");
worksheet.GetRange("C1").SetValue("Horizontal alignment of A1: " + defaultCell.GetAlignHorizontal());
worksheet.GetRange("C2").SetValue("Horizontal alignment of A2: " + rightCell.GetAlignHorizontal());