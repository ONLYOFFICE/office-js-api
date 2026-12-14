// Check whether the gridlines are shown on a sheet in a spreadsheet.

// How do I find out if the gridlines are turned on in a spreadsheet?

// Hide the gridlines and display the current gridline setting of the sheet in a spreadsheet.

let worksheet = Api.GetActiveSheet();
worksheet.SetDisplayGridlines(false);
worksheet.GetRange("A1").SetValue("The sheet displays gridlines: " + worksheet.GetDisplayGridlines());