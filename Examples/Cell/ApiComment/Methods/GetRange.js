// Find the cell to which a comment is attached in a spreadsheet.

// How do I get the cell of a comment in a spreadsheet?

// Highlight the commented cells and list their comments in a spreadsheet.

let worksheet = Api.GetActiveSheet();
worksheet.GetRange("B2").SetValue("Revenue");
worksheet.GetRange("B2").AddComment("Check the figures.");
worksheet.GetRange("C4").AddComment("Updated monthly.");
let comments = worksheet.GetComments();
for (let i = 0; i < comments.length; i++) {
	let cell = comments[i].GetRange();
	cell.SetFillColor(Api.CreateColorFromRGB(255, 255, 0));
	worksheet.GetRange("E" + (i + 1)).SetValue(cell.GetAddress(false, false) + ": " + comments[i].GetText());
}