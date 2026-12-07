// Set the borders that an above-average conditional formatting rule draws in a spreadsheet.

// How do I outline the values above the average with border lines in a spreadsheet?

// Draw a thick green frame around each value above the average in a spreadsheet.

let worksheet = Api.GetActiveSheet();

worksheet.GetRange("A1").SetValue("Performance Data");
worksheet.GetRange("A2").SetValue(65);
worksheet.GetRange("A3").SetValue(85);
worksheet.GetRange("A4").SetValue(95);
worksheet.GetRange("A5").SetValue(75);

let dataRange = worksheet.GetRange("A2:A5");
let formatConditions = dataRange.GetFormatConditions();
let aboveAverageCondition = formatConditions.AddAboveAverage();

let borderColor = Api.RGB(0, 176, 80);
aboveAverageCondition.SetBorders("Top", "Thick", borderColor);
aboveAverageCondition.SetBorders("Bottom", "Thick", borderColor);
aboveAverageCondition.SetBorders("Left", "Thick", borderColor);
aboveAverageCondition.SetBorders("Right", "Thick", borderColor);

worksheet.GetRange("C1").SetValue("Borders applied:");
worksheet.GetRange("C2").SetValue("Green frame around the values above the average");