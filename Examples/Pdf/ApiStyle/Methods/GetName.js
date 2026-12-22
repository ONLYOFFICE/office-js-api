// Get the name of the current table style in a PDF.

// Helps when reading the name of a table style.

// Get a table style and display its name in the first cell.

const doc = Api.GetDocument();
const page = doc.GetPage(0);

const table = Api.CreateTable(3, 3);
const style = doc.GetStyle("Dark Style 1 - Accent 2");
table.SetStyle(style);
const paragraph = Api.CreateParagraph();
paragraph.AddText("Style name: " + style.GetName());
table.GetCell(0, 0).GetContent().Push(paragraph);

page.AddObject(table);
