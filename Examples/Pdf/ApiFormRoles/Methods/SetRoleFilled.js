// Mark a role as filled after its fields are filled in a PDF.

// How do I save the name, ID and email of the user who filled in a role in a PDF?

// Fill in the customer field, mark the Customer role as filled and show the result in a PDF.

let doc = Api.GetDocument();
let page = doc.GetPage(0);
let roles = doc.GetFormRoles();
roles.Add("Customer");

let textField = Api.CreateTextField([10, 10, 300, 32]);
page.AddObject(textField);
textField.SetRole("Customer");
textField.SetValue("John Smith");

roles.SetRoleFilled("Customer", true, {
    "name": "John Smith",
    "id": "uid-1",
    "email": "john.smith@example.com"
});

let resultField = Api.CreateTextField([10, 40, 300, 62]);
page.AddObject(resultField);
resultField.SetValue("Customer role is filled: " + roles.IsRoleFilled("Customer"));