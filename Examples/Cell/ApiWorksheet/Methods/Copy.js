// Copy a sheet with its data and formatting to another position in a spreadsheet.

// How do I duplicate a sheet in a spreadsheet?

// Create a sheet for each month from a template sheet in a spreadsheet.

let template = Api.GetActiveSheet();
template.SetName("Template");
template.GetRange("A1").SetValue("Month");
template.GetRange("B1").SetValue("Revenue");
template.GetRange("A1:B1").SetBold(true);
let january = template.Copy();
january.SetName("January");
january.GetRange("A2").SetValue("January");
let february = template.Copy(undefined, january);
february.SetName("February");
february.GetRange("A2").SetValue("February");
let copyBefore = template.Copy(template);
copyBefore.GetRange("A2").SetValue("The copy before the template is named " + copyBefore.GetName());