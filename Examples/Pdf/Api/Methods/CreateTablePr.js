// Create a reusable table properties object in a PDF.

// The new object holds empty table properties that can be filled and applied to a table style.

// Build table properties with a dark gray grid and apply them to the style of a table.

const doc = Api.GetDocument();
const page = doc.GetPage(0);

const table = Api.CreateTable(3, 3);
const style = doc.GetStyle("Medium Style 2 - Accent 1");
table.SetStyle(style);
const tablePr = Api.CreateTablePr();
tablePr.SetTableBorderAll("single", 0.5, Api.CreateSolidFill(Api.RGB(51, 51, 51)));
style.SetTablePr(tablePr);

page.AddObject(table);
