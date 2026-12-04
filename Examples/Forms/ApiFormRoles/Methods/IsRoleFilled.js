// Check if a form role is filled.

// Find out which roles have already submitted their part of the form.

// Add a text form for each of two roles, fill in and mark one role as filled and write the state of both roles into the document.

let doc = Api.GetDocument();
let roles = doc.GetFormRoles();
roles.Add("Customer");
roles.Add("Seller");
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
customerForm.SetText("John Smith");
roles.SetRoleFilled("Customer", true);
let resultParagraph = Api.CreateParagraph();
["Customer", "Seller"].forEach(roleName => {
    resultParagraph.AddText(roleName + " role is filled: " + roles.IsRoleFilled(roleName));
    resultParagraph.AddLineBreak();
});
doc.Push(resultParagraph);