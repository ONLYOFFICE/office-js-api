// Get the cell range that a border belongs to in a spreadsheet.

// How do I find which range a border object was taken from in a spreadsheet?

// Draw a thick right border, fill the range of this border with color and display its address in a spreadsheet.

let worksheet = Api.GetActiveSheet();
let range = worksheet.GetRange("B3:D5");
range.SetBorders("Right", "Thick", Api.RGB(255, 111, 61));
let parent = range.GetBorders().GetItem("Right").GetParent();
parent.SetFillColor(Api.RGB(255, 242, 204));
worksheet.GetRange("F3").SetValue("The right border belongs to the range: " + parent.GetAddress(false, false));