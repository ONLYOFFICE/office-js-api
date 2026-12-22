// Set the inner vertical borders through the table properties in a PDF.

// Inner vertical borders are all the column separators except the outer edges.

// Draw thin orange separators between the table columns.

const doc = Api.GetDocument();
const page = doc.GetPage(0);

const table = Api.CreateTable(3, 3);
const style = doc.GetStyle("No Style, Table Grid");
table.SetStyle(style);
const tablePr = style.GetTablePr();
tablePr.SetTableBorderInsideV("single", 0.5, Api.CreateSolidFill(Api.RGB(255, 111, 61)));
style.SetTablePr(tablePr);

page.AddObject(table);
