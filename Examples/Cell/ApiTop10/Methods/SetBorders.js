// Set the borders that a top 10 conditional formatting rule draws in a spreadsheet.

// How do I mark the highest values of a range with border lines in a spreadsheet?

// Draw double blue lines above and below each of the two highest scores in a spreadsheet.

let worksheet = Api.GetActiveSheet();

worksheet.GetRange("A1").SetValue("Test Scores");
worksheet.GetRange("A2").SetValue(88);
worksheet.GetRange("A3").SetValue(92);
worksheet.GetRange("A4").SetValue(76);
worksheet.GetRange("A5").SetValue(94);

let range = worksheet.GetRange("A2:A5");
let formatConditions = range.GetFormatConditions();
let top10Condition = formatConditions.AddTop10();
top10Condition.SetRank(2);

let borderColor = Api.RGB(0, 112, 192);
top10Condition.SetBorders("Top", "Double", borderColor);
top10Condition.SetBorders("Bottom", "Double", borderColor);

worksheet.GetRange("C1").SetValue("Borders applied:");
worksheet.GetRange("C2").SetValue("Double blue lines above and below the top 2 scores");