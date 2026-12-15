// Get the title of a protected range in a spreadsheet.

// How do I read the name of a locked area in a spreadsheet?

// Find the first protected range of a sheet and display its title in a spreadsheet.

let worksheet = Api.GetActiveSheet();
worksheet.AddProtectedRange("protectedRange", "$A$1:$B$1");
let protectedRange = worksheet.GetAllProtectedRanges()[0];
let title = protectedRange.GetTitle();
worksheet.GetRange("A3").SetValue("Title: " + title);