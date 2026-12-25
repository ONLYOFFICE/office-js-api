// Set the borders that a unique-values conditional formatting rule draws in a spreadsheet.

// How do I outline the repeated values of a range with border lines in a spreadsheet?

// Switch the rule to duplicate values, draw a red frame around each repeated fruit and display the style and the color of its left line in a spreadsheet.

let worksheet = Api.GetActiveSheet();

worksheet.GetRange("A1").SetValue("Data");
worksheet.GetRange("A2").SetValue("Apple");
worksheet.GetRange("A3").SetValue("Banana");
worksheet.GetRange("A4").SetValue("Apple");
worksheet.GetRange("A5").SetValue("Orange");
worksheet.GetRange("A6").SetValue("Banana");

let range = worksheet.GetRange("A2:A6");
let formatConditions = range.GetFormatConditions();
let uniqueValuesCondition = formatConditions.AddUniqueValues();
uniqueValuesCondition.SetDupeUnique("xlDuplicate");

let borderColor = Api.RGB(255, 0, 0);
uniqueValuesCondition.SetBorders("Top", "Thin", borderColor);
uniqueValuesCondition.SetBorders("Bottom", "Thin", borderColor);
uniqueValuesCondition.SetBorders("Left", "Thin", borderColor);
uniqueValuesCondition.SetBorders("Right", "Thin", borderColor);

let leftBorder = uniqueValuesCondition.GetBorders().GetItem("Left");
worksheet.GetRange("C1").SetValue("Left border of the repeated values: " + leftBorder.GetLineStyle() + ", " + leftBorder.GetColor().GetHex());