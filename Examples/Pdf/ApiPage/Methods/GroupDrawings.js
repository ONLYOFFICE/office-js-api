// Group shapes which are already on a page in a PDF.

// Create two shapes and add them to a page in a PDF.

// Combine the shapes into a single group on the same page in a PDF.

const doc = Api.GetDocument();
const page = doc.GetPage(0);

const fill1 = Api.CreateSolidFill(Api.RGB(255, 111, 61));
const fill2 = Api.CreateSolidFill(Api.RGB(111, 255, 61));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());

const shape1 = Api.CreateShape("flowChartMagneticTape", 70 * 36000, 40 * 36000, fill1, stroke);
shape1.SetPosition(20 * 36000, 30 * 36000);
page.AddObject(shape1);

const shape2 = Api.CreateShape("flowChartMagneticTape", 70 * 36000, 40 * 36000, fill2, stroke);
shape2.SetPosition(110 * 36000, 75 * 36000);
page.AddObject(shape2);

page.GroupDrawings([shape1, shape2]);
