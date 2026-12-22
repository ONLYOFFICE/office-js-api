// Set all the table borders at once through the table properties in a PDF.

// The same border is applied to the outer edges and to the inner separators.

// Draw a uniform dark gray grid for the whole table.

const doc = Api.GetDocument();
const page = doc.GetPage(0);

const table = Api.CreateTable(3, 3);
const style = doc.GetStyle("No Style, Table Grid");
table.SetStyle(style);
const tablePr = style.GetTablePr();
tablePr.SetTableBorderAll("single", 2, Api.CreateSolidFill(Api.RGB(51, 51, 51)));
style.SetTablePr(tablePr);

page.AddObject(table);
