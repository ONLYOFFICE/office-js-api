// Set the inner horizontal borders through the table properties in a PDF.

// Inner horizontal borders are all the row separators except the outer edges.

// Draw thin orange separators between the table rows.

const doc = Api.GetDocument();
const page = doc.GetPage(0);

const table = Api.CreateTable(3, 3);
const style = doc.GetStyle("No Style, Table Grid");
table.SetStyle(style);
const tablePr = style.GetTablePr();
tablePr.SetTableBorderInsideH("single", 0.5, Api.CreateSolidFill(Api.RGB(255, 111, 61)));
style.SetTablePr(tablePr);

page.AddObject(table);
