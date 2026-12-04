// Get the cell range that a borders collection belongs to in a spreadsheet.

// How do I find which range a borders collection was taken from in a spreadsheet?

// Draw a frame around a range, then read the range of its borders and display its address in a spreadsheet.

let worksheet = Api.GetActiveSheet();
let range = worksheet.GetRange("B3:C4");
range.SetBorders("Top", "Thick", Api.RGB(0, 112, 192));
range.SetBorders("Bottom", "Thick", Api.RGB(0, 112, 192));
range.SetBorders("Left", "Thick", Api.RGB(0, 112, 192));
range.SetBorders("Right", "Thick", Api.RGB(0, 112, 192));
let borders = range.GetBorders();
worksheet.GetRange("E3").SetValue("The borders belong to the range: " + borders.GetParent().GetAddress(false, false));