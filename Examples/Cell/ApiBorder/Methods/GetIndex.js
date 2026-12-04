// Get the position of a range border in a spreadsheet.

// How do I find out which side a border object describes in a spreadsheet?

// Draw a red and a blue border on a range and display the position of each border next to it in a spreadsheet.

let worksheet = Api.GetActiveSheet();
let range = worksheet.GetRange("B3:D5");
range.SetBorders("Top", "Thick", Api.RGB(255, 0, 0));
range.SetBorders("Bottom", "Thick", Api.RGB(0, 112, 192));
let borders = range.GetBorders();
worksheet.GetRange("F3").SetValue("Position of the red border of B3:D5: " + borders.GetItem("top").GetIndex());
worksheet.GetRange("F5").SetValue("Position of the blue border of B3:D5: " + borders.GetItem("bottom").GetIndex());