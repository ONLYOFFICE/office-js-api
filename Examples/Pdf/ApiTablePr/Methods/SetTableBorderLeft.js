// Set the left table border through the table properties in a PDF.

// The border fill accepts any ApiFill object, not only a solid color.

// Apply a dark gray border to the left of the table.

const doc = Api.GetDocument();
const page = doc.GetPage(0);

const table = Api.CreateTable(3, 3);
const style = doc.GetStyle("No Style, Table Grid");
table.SetStyle(style);
const tablePr = style.GetTablePr();
tablePr.SetTableBorderLeft("single", 1, Api.CreateSolidFill(Api.RGB(51, 51, 51)));
style.SetTablePr(tablePr);

page.AddObject(table);
