// Mark a form as final to complete its preparation in a PDF.

// A final form can only be filled in, so mark it as final at the end of the script.

// Add a role with a filled text field and mark the form as final in a PDF.

let doc = Api.GetDocument();
let page = doc.GetPage(0);
let roles = doc.GetFormRoles();
roles.Add("Customer");

let textField = Api.CreateTextField([10, 10, 300, 32]);
page.AddObject(textField);
textField.SetRole("Customer");
textField.SetValue("John Smith");

roles.SetFinal(true);