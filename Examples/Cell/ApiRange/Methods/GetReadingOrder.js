// Get the text direction of a cell range in a spreadsheet.

// How do I find out whether a cell reads right-to-left in a spreadsheet?

// Put the same text with Latin, Arabic and Chinese words into two cells, make the second cell read right-to-left and display the reading order of both cells in a spreadsheet.

const worksheet = Api.GetActiveSheet();
worksheet.GetRange("A1").SetColumnWidth(25);
const defaultCell = worksheet.GetRange("A1");
defaultCell.SetValue("Hello, مرحبا, 你好");
const rtlCell = worksheet.GetRange("A2");
rtlCell.SetValue("Hello, مرحبا, 你好");
rtlCell.SetReadingOrder("rtl");
worksheet.GetRange("C1").SetValue("Reading order of A1: " + defaultCell.GetReadingOrder());
worksheet.GetRange("C2").SetValue("Reading order of A2: " + rtlCell.GetReadingOrder());