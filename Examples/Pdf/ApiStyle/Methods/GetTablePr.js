// Read the table properties of a PDF table style.

// The returned properties keep the whole table borders and the table background.

// Copy the borders of one table style into another one.

const doc = Api.GetDocument();
const page = doc.GetPage(0);

const table = Api.CreateTable(3, 3);
const sourceStyle = doc.GetStyle("Medium Style 2 - Accent 1");
const targetStyle = doc.GetStyle("No Style, Table Grid");
table.SetStyle(targetStyle);
targetStyle.SetTablePr(sourceStyle.GetTablePr());

page.AddObject(table);
