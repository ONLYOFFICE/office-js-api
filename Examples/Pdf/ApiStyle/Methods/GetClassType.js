// Get the class type of the ApiStyle object in a PDF.

// Helps when checking the class type of a table style.

// Get a table style from the PDF and display its class type.

const doc = Api.GetDocument();
const page = doc.GetPage(0);

const table = Api.CreateTable(3, 3);
const style = doc.GetStyle("Dark Style 1 - Accent 2");
table.SetStyle(style);
const paragraph = Api.CreateParagraph();
paragraph.AddText("Class type: " + style.GetClassType());
table.GetCell(0, 0).GetContent().Push(paragraph);

page.AddObject(table);
