// Delete characters after the text cursor in a shape on a slide.

// Text deletion methods edit text in interactive or plugin mode, as the Delete key does.

// Select the paragraph, move the cursor to its start, then delete the first word.

const presentation = Api.GetPresentation();
const slide = presentation.GetSlideByIndex(0);
slide.RemoveAllObjects();

const shape = Api.CreateShape("rect", 3000000, 1000000);
const docContent = shape.GetContent();
const paragraph = docContent.GetElement(0);
paragraph.AddText("Hello World");
slide.AddObject(shape);

paragraph.Select();
presentation.MoveCursorLeft(1);
presentation.DeleteForward(6);