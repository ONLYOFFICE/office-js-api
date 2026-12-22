// Group multiple shapes together in a PDF.

// Combine shapes so they move and resize as one unit in a PDF.

// Bundle two new shapes into a single object and place it on a page in a PDF.

const doc = Api.GetDocument();
const page = doc.GetPage(0);

const fill1 = Api.CreateSolidFill(Api.RGB(255, 111, 61));
const fill2 = Api.CreateSolidFill(Api.RGB(51, 51, 51));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());

const shape1 = Api.CreateShape("rect", 80 * 36000, 50 * 36000, fill1, stroke);
shape1.SetPosition(20 * 36000, 30 * 36000);
const shape2 = Api.CreateShape("rect", 60 * 36000, 40 * 36000, fill2, stroke);
shape2.SetPosition(120 * 36000, 70 * 36000);

const group = Api.CreateGroup([shape1, shape2]);
page.AddObject(group);
