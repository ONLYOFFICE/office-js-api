// Delete the last word of a paragraph in a document.

// Each deletion removes one character before the cursor, as the Backspace key does.

// Move the cursor to the end of the document and delete ten characters before it.

let doc = Api.GetDocument();
let paragraph = doc.GetElement(0);
paragraph.AddText("This is the text in your document.");
doc.MoveCursorToEnd();
doc.DeleteBackward(10);