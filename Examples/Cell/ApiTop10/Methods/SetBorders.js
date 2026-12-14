// Set the borders that a top 10 conditional formatting rule draws in a spreadsheet.

// How do I mark the highest values of a range with border lines in a spreadsheet?

// Draw dash-dot blue lines above and below each of the two highest scores and display the style of the top line in a spreadsheet.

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
top10Condition.SetBorders("Top", "DashDot", borderColor);
top10Condition.SetBorders("Bottom", "DashDot", borderColor);

let topBorder = top10Condition.GetBorders().GetItem("Top");
worksheet.GetRange("C1").SetValue("Top border of the top 2 scores: " + topBorder.GetLineStyle() + ", " + topBorder.GetColor().GetHex());