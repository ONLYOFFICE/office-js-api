// Get the borders of a cell range in a spreadsheet.

// How do I read which border lines are drawn around a range in a spreadsheet?

// Draw different lines on three edges of a range and display the style and color of each edge in a spreadsheet.

let worksheet = Api.GetActiveSheet();
let range = worksheet.GetRange("B3:D6");
range.SetBorders("Top", "Thick", Api.RGB(255, 0, 0));
range.SetBorders("Bottom", "MediumDashed", Api.RGB(0, 112, 192));
range.SetBorders("Left", "Medium", Api.RGB(0, 176, 80));
let borders = range.GetBorders();
let positions = ["Top", "Bottom", "Left", "Right"];
for (let i = 0; i < positions.length; i++) {
    let border = borders.GetItem(positions[i]);
    let color = border.GetColor();
    worksheet.GetRange("F" + (i + 3)).SetValue(positions[i] + " border of B3:D6: " + border.GetLineStyle() + (color ? ", " + color.GetHex() : ""));
}