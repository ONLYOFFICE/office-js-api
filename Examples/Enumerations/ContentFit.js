// Find the drawings of a slide which do not fit in a presentation.

// How do I check all the drawings of a slide for overflowing text and for drawings out of the slide?

// Mark the shapes whose text does not fit in orange and the drawings out of the slide in red.

const presentation = Api.GetPresentation();
const slide = presentation.GetSlideByIndex(0);
slide.RemoveAllObjects();

const fill = Api.CreateSolidFill(Api.RGB(61, 74, 107));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());
const texts = ["Quarterly report", "The quarterly report shows steady growth in every region, with new customers in the north and a strong return rate in the south.", "Next steps"];
const positions = [608400, 3888000, presentation.GetWidth() - 40 * 36000];
for (let i = 0; i < texts.length; i++) {
	const shape = Api.CreateShape("rect", 80 * 36000, 20 * 36000, fill, stroke);
	shape.SetPosition(positions[i], 1267200);
	shape.GetDocContent().GetElement(0).AddText(texts[i]);
	slide.AddObject(shape);
}

const drawings = slide.GetAllDrawings();
for (let i = 0; i < drawings.length; i++) {
	const fit = drawings[i].GetContentFit();
	if (!fit.textFits) {
		drawings[i].Fill(Api.CreateSolidFill(Api.RGB(255, 111, 61)));
	} else if (!fit.onSlide) {
		drawings[i].Fill(Api.CreateSolidFill(Api.RGB(192, 0, 0)));
	}
}