// Fetch a specific comment by its unique ID in a presentation.

// How do I look up a comment using its ID in a presentation?

// Store the ID of a slide comment and use it to read the author and text of the comment.

const presentation = Api.GetPresentation();
const slide = presentation.GetSlideByIndex(0);
slide.RemoveAllObjects();

const fill = Api.CreateSolidFill(Api.RGB(255, 111, 61));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());
const shape = Api.CreateShape("rect", 300 * 36000, 130 * 36000, fill, stroke);
shape.SetPosition(15 * 36000, 35 * 36000);
slide.AddObject(shape);

slide.AddComment(15 * 36000, 35 * 36000, "Check the numbers", "John Smith");
const commentId = presentation.GetAllComments()[0].GetId();
const comment = presentation.GetCommentById(commentId);

const paragraph = shape.GetDocContent().GetElement(0);
paragraph.AddText("Comment by " + comment.GetAuthorName() + ": " + comment.GetText());