// Remove a math equation from the document.

// Deleting the equation detaches it from its paragraph, so it no longer has a parent.

// Create an equation, delete it and report the result, then try deleting it again to show it now returns false.

let doc = Api.GetDocument();
let math = doc.GetMaths().Add("a^2 + b^2 = c^2");
let deleted = math.Delete();
let deletedAgain = math.Delete();
let paragraph = Api.CreateParagraph();
paragraph.AddText("Deleted: " + deleted + ", deleted again: " + deletedAgain + ", parent: " + math.GetParent());
doc.Push(paragraph);
