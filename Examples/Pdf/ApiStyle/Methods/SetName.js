// Set a new name for the table style in a PDF.

// Helps when renaming a table style.

// Get a table style, rename it, and display the new name.

const doc = Api.GetDocument();
const page = doc.GetPage(0);

const table = Api.CreateTable(3, 3);
const style = doc.GetStyle("Dark Style 1 - Accent 2");
style.SetName("My Custom Table Style");
table.SetStyle(style);
const paragraph = Api.CreateParagraph();
paragraph.AddText("New style name: " + style.GetName());
table.GetCell(0, 0).GetContent().Push(paragraph);

page.AddObject(table);
