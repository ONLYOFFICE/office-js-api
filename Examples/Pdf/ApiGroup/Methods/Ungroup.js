// Split a group of drawings into separate shapes in a PDF.

// Keep the original group intact and place its copy below it in a PDF.

// Ungroup the copy so its shapes become individually editable in a PDF.

const doc = Api.GetDocument();
const page = doc.GetPage(0);

const fill1 = Api.CreateSolidFill(Api.RGB(255, 111, 61));
const fill2 = Api.CreateSolidFill(Api.RGB(61, 155, 255));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());

const shape1 = Api.CreateShape("rect", 60 * 36000, 40 * 36000, fill1, stroke);
shape1.SetPosition(20 * 36000, 20 * 36000);
const shape2 = Api.CreateShape("ellipse", 60 * 36000, 40 * 36000, fill2, stroke);
shape2.SetPosition(100 * 36000, 20 * 36000);

const group = Api.CreateGroup([shape1, shape2]);
page.AddObject(group);

const copyGroup = group.Copy();
copyGroup.SetPosition(20 * 36000, 80 * 36000);
page.AddObject(copyGroup);
copyGroup.Ungroup();
