// Get the borders that a unique-values conditional formatting rule draws in a spreadsheet.

// How do I read the border lines that mark the values met only once in a spreadsheet?

// Underline the unique values with a dashed orange line, then display the style and color of this line in a spreadsheet.

let worksheet = Api.GetActiveSheet();

worksheet.GetRange("A1").SetValue("Data");
worksheet.GetRange("A2").SetValue("Apple");
worksheet.GetRange("A3").SetValue("Banana");
worksheet.GetRange("A4").SetValue("Apple");
worksheet.GetRange("A5").SetValue("Orange");

let range = worksheet.GetRange("A2:A5");
let formatConditions = range.GetFormatConditions();
let uniqueValuesCondition = formatConditions.AddUniqueValues();
uniqueValuesCondition.SetBorders("Bottom", "MediumDashed", Api.RGB(255, 111, 61));

let bottomBorder = uniqueValuesCondition.GetBorders().GetItem("Bottom");
worksheet.GetRange("C1").SetValue("Bottom border of the unique values:");
worksheet.GetRange("C2").SetValue(bottomBorder.GetLineStyle() + ", " + bottomBorder.GetColor().GetHex());