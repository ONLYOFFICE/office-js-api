// Get the user ID of the author of a comment reply in a presentation.

// How do I find out which user account wrote a reply to a slide comment?

// Reply to a slide comment and show the user ID saved with the reply next to the author name.

const presentation = Api.GetPresentation();
const slide = presentation.GetSlideByIndex(0);
slide.RemoveAllObjects();

const fill = Api.CreateSolidFill(Api.RGB(255, 111, 61));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());
const shape = Api.CreateShape("rect", 300 * 36000, 130 * 36000, fill, stroke);
shape.SetPosition(15 * 36000, 35 * 36000);
slide.AddObject(shape);

slide.AddComment(15 * 36000, 35 * 36000, "Please check the totals.", "John Smith", "uid-1");
const comment = presentation.GetAllComments()[0];
comment.AddReply("The totals are correct.", "Mark Potato", "uid-2");
const reply = comment.GetReply(0);

const paragraph = shape.GetDocContent().GetElement(0);
paragraph.AddText("Reply by " + reply.GetAuthorName() + ", user ID: " + reply.GetUserId());