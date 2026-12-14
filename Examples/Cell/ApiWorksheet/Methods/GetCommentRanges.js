// Get the cells of all comments on a sheet in a spreadsheet.

// How do I find all commented cells on a sheet in a spreadsheet?

// List the address and the text of each comment on a sheet in a spreadsheet.

let worksheet = Api.GetActiveSheet();
worksheet.GetRange("B2").SetValue("Revenue");
worksheet.GetRange("B2").AddComment("Check the figures.");
worksheet.GetRange("C4").AddComment("Updated monthly.");
let comments = worksheet.GetComments();
let ranges = worksheet.GetCommentRanges();
for (let i = 0; i < ranges.length; i++) {
	worksheet.GetRange("E" + (i + 1)).SetValue(ranges[i].GetAddress(false, false) + ": " + comments[i].GetText());
}