// Get the type of a group of drawings in a PDF.

// Identify what kind of object a group is in a PDF.

// Retrieve the class name of a group and display it inside one of its shapes in a PDF.

const doc = Api.GetDocument();
const page = doc.GetPage(0);

const fill1 = Api.CreateSolidFill(Api.RGB(255, 111, 61));
const fill2 = Api.CreateSolidFill(Api.RGB(111, 255, 61));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());

const shape1 = Api.CreateShape("rect", 100 * 36000, 50 * 36000, fill1, stroke);
shape1.SetPosition(20 * 36000, 30 * 36000);
page.AddObject(shape1);

const shape2 = Api.CreateShape("ellipse", 60 * 36000, 40 * 36000, fill2, stroke);
shape2.SetPosition(130 * 36000, 35 * 36000);
page.AddObject(shape2);

const group = page.GroupDrawings([shape1, shape2]);
const classType = group.GetClassType();

const docContent = shape1.GetContent();
const paragraph = docContent.GetElement(0);
paragraph.AddText("Class Type = " + classType);
