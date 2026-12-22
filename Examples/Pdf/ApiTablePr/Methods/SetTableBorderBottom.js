// Set the bottom table border through the table properties in a PDF.

// The border is described by its style, its width in millimeters and its fill.

// Apply a dark gray border below the table.

const doc = Api.GetDocument();
const page = doc.GetPage(0);

const table = Api.CreateTable(3, 3);
const style = doc.GetStyle("No Style, Table Grid");
table.SetStyle(style);
const tablePr = style.GetTablePr();
tablePr.SetTableBorderBottom("single", 1, Api.CreateSolidFill(Api.RGB(51, 51, 51)));
style.SetTablePr(tablePr);

page.AddObject(table);
