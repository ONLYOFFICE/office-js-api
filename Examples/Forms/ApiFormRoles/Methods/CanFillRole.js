// Check if a form role can be filled now.

// A role can be filled only after all the roles that precede it in the filling order are filled.

// Add a text form for each of two roles, check the Seller role before and after the Customer role is filled and write the result into the document.

let doc = Api.GetDocument();
let roles = doc.GetFormRoles();
roles.Add("Customer");
roles.Add("Seller");
roles.GetAllRoles().forEach(roleName => {
    if (roleName !== "Customer" && roleName !== "Seller") {
        roles.SetRoleFilled(roleName, true);
    }
});
let customerForm = Api.CreateTextForm({
	"key": "CustomerName",
	"role": "Customer",
	"placeholder": "Customer name"
});
let sellerForm = Api.CreateTextForm({
	"key": "SellerName",
	"role": "Seller",
	"placeholder": "Seller name"
});
let paragraph = doc.GetElement(0);
paragraph.AddElement(customerForm);
paragraph.AddText(" ");
paragraph.AddElement(sellerForm);
let resultParagraph = Api.CreateParagraph();
resultParagraph.AddText("Seller can fill before Customer: " + roles.CanFillRole("Seller"));
resultParagraph.AddLineBreak();
customerForm.SetText("John Smith");
roles.SetRoleFilled("Customer", true);
resultParagraph.AddText("Seller can fill after Customer: " + roles.CanFillRole("Seller"));
doc.Push(resultParagraph);