// Set the medium weight for a cell border.

// How do I set the weight of a border line?

// Get a border of a cell and change its weight to medium.

let worksheet = Api.GetActiveSheet();
worksheet.GetRange("E2").GetBorders().GetItem("Bottom").SetWeight("Medium");