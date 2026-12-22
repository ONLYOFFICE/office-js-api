// Check the class type of the table properties object in a PDF.

// The class type is "tablePr" for any table properties object.

// Read the class type of the table style properties and write it into the first cell.

const doc = Api.GetDocument();
const page = doc.GetPage(0);

const table = Api.CreateTable(3, 3);
const style = doc.GetStyle("Medium Style 2 - Accent 1");
table.SetStyle(style);
const tablePr = style.GetTablePr();
const paragraph = Api.CreateParagraph();
paragraph.AddText("Class type: " + tablePr.GetClassType());
table.GetCell(0, 0).GetContent().Push(paragraph);

page.AddObject(table);
