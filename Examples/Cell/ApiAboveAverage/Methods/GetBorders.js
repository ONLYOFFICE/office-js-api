// Get the borders that an above-average conditional formatting rule draws in a spreadsheet.

// How do I read the border lines that mark the values above the average in a spreadsheet?

// Underline the values above the average with a dashed green line, then display the style and color of this line in a spreadsheet.

let worksheet = Api.GetActiveSheet();

worksheet.GetRange("A1").SetValue("Performance Data");
worksheet.GetRange("A2").SetValue(65);
worksheet.GetRange("A3").SetValue(85);
worksheet.GetRange("A4").SetValue(95);
worksheet.GetRange("A5").SetValue(75);

let dataRange = worksheet.GetRange("A2:A5");
let formatConditions = dataRange.GetFormatConditions();
let aboveAverageCondition = formatConditions.AddAboveAverage();
aboveAverageCondition.SetBorders("Bottom", "Dashed", Api.RGB(0, 176, 80));

let bottomBorder = aboveAverageCondition.GetBorders().GetItem("Bottom");
worksheet.GetRange("C1").SetValue("Bottom border of the values above the average:");
worksheet.GetRange("C2").SetValue(bottomBorder.GetLineStyle() + ", " + bottomBorder.GetColor().GetHex());