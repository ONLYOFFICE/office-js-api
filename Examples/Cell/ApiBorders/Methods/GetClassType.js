// Get the class type of a borders collection in a spreadsheet.

// How do I check that an object is a collection of cell borders in a spreadsheet?

// Draw two borders of a range and compare the class type of its borders collection with the class type of one border in a spreadsheet.

let worksheet = Api.GetActiveSheet();
let range = worksheet.GetRange("B3:D6");
range.SetBorders("Top", "Thick", Api.RGB(255, 0, 0));
range.SetBorders("Bottom", "Thick", Api.RGB(255, 0, 0));
let borders = range.GetBorders();
worksheet.GetRange("F3").SetValue("Class type of the borders of B3:D6: " + borders.GetClassType());
worksheet.GetRange("F4").SetValue("Class type of its top border: " + borders.GetItem("Top").GetClassType());