// Get the access level of all users of a protected range in a spreadsheet.

// How do I check what anyone without explicit permission can do with a locked range in a spreadsheet?

// Hide a protected range from everyone and display its access level in a spreadsheet.

let worksheet = Api.GetActiveSheet();
let protectedRange = worksheet.AddProtectedRange("Budget", "Sheet1!$A$1:$B$3");
protectedRange.SetAnyoneType("NotView");
worksheet.GetRange("D1").SetValue("Access level of anyone: " + protectedRange.GetAnyoneType());