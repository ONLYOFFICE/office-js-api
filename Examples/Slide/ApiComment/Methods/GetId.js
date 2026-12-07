// Read the unique identifier of a comment in a presentation.

// How do I get the ID assigned to a comment on a slide?

// Use comment IDs to tell apart comments with the same author and text.

const presentation = Api.GetPresentation();
const slide = presentation.GetSlideByIndex(0);
slide.RemoveAllObjects();

const fill = Api.CreateSolidFill(Api.RGB(255, 111, 61));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());
const shape = Api.CreateShape("rect", 300 * 36000, 130 * 36000, fill, stroke);
shape.SetPosition(15 * 36000, 35 * 36000);
slide.AddObject(shape);

slide.AddComment(15 * 36000, 35 * 36000, "Check the numbers", "John Smith");
slide.AddComment(15 * 36000, 60 * 36000, "Check the numbers", "John Smith");
const comments = presentation.GetAllComments();

const paragraph = shape.GetDocContent().GetElement(0);
paragraph.AddText("First comment ID: " + comments[0].GetId() + "; second comment ID: " + comments[1].GetId());