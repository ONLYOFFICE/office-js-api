// Get the title of a protected range in a spreadsheet.

// How do I read the name of a locked area in a spreadsheet?

// Rename a protected range and display its current title in a spreadsheet.

let worksheet = Api.GetActiveSheet();
let protectedRange = worksheet.AddProtectedRange("Budget", "Sheet1!$A$1:$B$3");
protectedRange.SetTitle("Costs");
worksheet.GetRange("D1").SetValue("Title of the protected range: " + protectedRange.GetTitle());