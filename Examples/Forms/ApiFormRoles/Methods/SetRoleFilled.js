// Mark a form role as filled after its forms are filled in.

// Save the name, ID and email of the user who filled in the role.

// Fill in the customer form, mark the Customer role as filled and write the result into the document.

let doc = Api.GetDocument();
let roles = doc.GetFormRoles();
roles.Add("Customer");
let textForm = doc.InsertTextForm({
	key: "Name",
	role: "Customer",
	placeholder: "Enter your name"
});
textForm.SetText("John Smith");
roles.SetRoleFilled("Customer", true, {
	name: "John Smith",
	id: "uid-1",
	email: "john.smith@example.com"
});
let paragraph = Api.CreateParagraph();
paragraph.AddText("The Customer role is filled: " + roles.IsRoleFilled("Customer"));
doc.Push(paragraph);