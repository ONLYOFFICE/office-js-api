// Get the class type of a range border in a spreadsheet.

// How do I check that an object is a single cell border in a spreadsheet?

// Draw a thick top border, read the class type of this border and display it next to the range in a spreadsheet.

let worksheet = Api.GetActiveSheet();
let range = worksheet.GetRange("B3:D3");
range.SetBorders("Top", "Thick", Api.RGB(255, 111, 61));
let topBorder = range.GetBorders().GetItem("Top");
worksheet.GetRange("F3").SetValue("Class type of the top border of B3:D3: " + topBorder.GetClassType());