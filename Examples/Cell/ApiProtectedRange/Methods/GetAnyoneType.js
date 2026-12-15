// Get the access level of all users of a protected range in a spreadsheet.

// How do I check what anyone without explicit permission can do with a locked range in a spreadsheet?

// Hide a protected range from everyone and display its access level in a spreadsheet.

let worksheet = Api.GetActiveSheet();
worksheet.AddProtectedRange("protectedRange", "$A$1:$B$1");
let protectedRange = worksheet.GetProtectedRange("protectedRange");
protectedRange.SetAnyoneType("NotView");
let anyoneType = protectedRange.GetAnyoneType();
worksheet.GetRange("A3").SetValue("Type: " + anyoneType);