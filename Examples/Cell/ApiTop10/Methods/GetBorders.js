// Get the borders that a top 10 conditional formatting rule draws in a spreadsheet.

// How do I read the border lines that mark the highest values in a spreadsheet?

// Draw red side borders around the two highest scores, then display the left border of the rule and its top border, which the rule does not set, in a spreadsheet.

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
top10Condition.SetBorders("Left", "Thin", Api.RGB(255, 0, 0));
top10Condition.SetBorders("Right", "Thin", Api.RGB(255, 0, 0));

let borders = top10Condition.GetBorders();
let leftBorder = borders.GetItem("Left");
worksheet.GetRange("C1").SetValue("Left border of the top 2 scores: " + leftBorder.GetLineStyle() + ", " + leftBorder.GetColor().GetHex());
worksheet.GetRange("C2").SetValue("Top border that the rule does not set: " + borders.GetItem("Top").GetLineStyle());