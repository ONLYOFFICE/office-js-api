// Get a reply to a comment by its index in a presentation.

// How do I read one specific reply in a comment thread on a slide?

// Add two replies to a slide comment and show the author and text of the second reply.

const presentation = Api.GetPresentation();
const slide = presentation.GetSlideByIndex(0);
slide.RemoveAllObjects();

const fill = Api.CreateSolidFill(Api.RGB(255, 111, 61));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());
const shape = Api.CreateShape("rect", 300 * 36000, 130 * 36000, fill, stroke);
shape.SetPosition(15 * 36000, 35 * 36000);
slide.AddObject(shape);

slide.AddComment(15 * 36000, 35 * 36000, "Are these figures final?", "John Smith");
const comment = presentation.GetAllComments()[0];
comment.AddReply("Not yet, the March data is missing.", "Mark Potato", "uid-2");
comment.AddReply("Updated, the figures are final now.", "Anna Smith", "uid-3");
const reply = comment.GetReply(1);

const paragraph = shape.GetDocContent().GetElement(0);
paragraph.AddText("Second reply by " + reply.GetAuthorName() + ": " + reply.GetText());