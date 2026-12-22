// Get the class type of the ApiTableStylePr object in a PDF.

// Helps when checking the class type of a table style part.

// Get the table style part from the PDF and display its class type.

const doc = Api.GetDocument();
const page = doc.GetPage(0);

const table = Api.CreateTable(3, 3);
const style = doc.GetStyle("Medium Style 2 - Accent 1");
const stylepr = style.GetConditionalTableStyle("wholeTable");
const paragraph = Api.CreateParagraph();
paragraph.AddText("Class type: " + stylepr.GetClassType());
table.GetCell(0, 0).GetContent().Push(paragraph);

page.AddObject(table);
