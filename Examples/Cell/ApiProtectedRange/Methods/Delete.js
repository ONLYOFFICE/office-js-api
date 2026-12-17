// Delete a protected range from a spreadsheet.

// How do I unlock cells that a protected range covers in a spreadsheet?

// Find a protected range by its title, delete it and display the number of the remaining ranges in a spreadsheet.

let worksheet = Api.GetActiveSheet();
worksheet.AddProtectedRange("protectedRange", "$A$1:$B$1");
let protectedRange = worksheet.GetProtectedRange("protectedRange");
protectedRange.Delete();
let count = worksheet.GetAllProtectedRanges().length;
worksheet.GetRange("A3").SetValue("Protected ranges: " + count);