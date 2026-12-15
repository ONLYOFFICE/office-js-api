// Get the cell range of a protected range in a spreadsheet.

// How do I find which cells a locked area covers in a spreadsheet?

// Find a protected range by its title and display the address of its cells in a spreadsheet.

let worksheet = Api.GetActiveSheet();
worksheet.AddProtectedRange("protectedRange", "$A$1:$B$1");
let protectedRange = worksheet.GetProtectedRange("protectedRange");
let range = protectedRange.GetRange();
worksheet.GetRange("A3").SetValue("Range: " + range.GetAddress(false, false));