// Mark a form as final to complete its preparation.

// A final form can only be filled in, so mark it as final at the end of the script.

// Add a role with a filled text form and mark the form as final.

let doc = Api.GetDocument();
let roles = doc.GetFormRoles();
roles.Add("Customer");
let textForm = Api.CreateTextForm({
	"key": "Name",
	"role": "Customer",
	"placeholder": "Enter your name"
});
let paragraph = doc.GetElement(0);
paragraph.AddElement(textForm);
textForm.SetText("John Smith");
roles.SetFinal(true);