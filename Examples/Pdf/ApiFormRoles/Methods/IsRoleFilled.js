// Check if a role is filled in a PDF.

// How do I find out which roles have already submitted their part of the form in a PDF?

// Fill in and mark one of two roles as filled and show the state of both roles in a PDF.

let doc = Api.GetDocument();
let page = doc.GetPage(0);
let roles = doc.GetFormRoles();
roles.Add("Customer");
roles.Add("Seller");

let customerField = Api.CreateTextField([10, 10, 300, 32]);
let sellerField = Api.CreateTextField([10, 40, 300, 62]);
page.AddObject(customerField);
page.AddObject(sellerField);
customerField.SetRole("Customer");
sellerField.SetRole("Seller");

customerField.SetValue("John Smith");
roles.SetRoleFilled("Customer", true);

let resultField = Api.CreateTextField([10, 70, 400, 92]);
page.AddObject(resultField);
resultField.SetValue(["Customer", "Seller"].map(function(roleName) {
    return roleName + " is filled: " + roles.IsRoleFilled(roleName);
}).join("; "));