// Get the cell range of a protected range in a spreadsheet.

// How do I find which cells a locked area covers in a spreadsheet?

// Move a protected range to other cells and display its address in a spreadsheet.

let worksheet = Api.GetActiveSheet();
let protectedRange = worksheet.AddProtectedRange("Budget", "Sheet1!$A$1:$B$3");
protectedRange.SetRange("Sheet1!$A$2:$C$5");
worksheet.GetRange("E1").SetValue("Cells of the protected range: " + protectedRange.GetRange().GetAddress(false, false));