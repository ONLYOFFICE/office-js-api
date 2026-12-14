// Check if a role can be filled now in a PDF.

// A role can be filled only after all the roles that precede it in the filling order are filled.

// Check the Seller role before and after the Customer role is filled and show the result in a PDF.

let doc = Api.GetDocument();
let page = doc.GetPage(0);
let roles = doc.GetFormRoles();
roles.Add("Customer");
roles.Add("Seller");
roles.GetAllRoles().forEach(function(roleName) {
    if (roleName !== "Customer" && roleName !== "Seller") {
        roles.SetRoleFilled(roleName, true);
    }
});

let customerField = Api.CreateTextField([10, 10, 300, 32]);
let sellerField = Api.CreateTextField([10, 40, 300, 62]);
page.AddObject(customerField);
page.AddObject(sellerField);
customerField.SetRole("Customer");
sellerField.SetRole("Seller");

let canFillBefore = roles.CanFillRole("Seller");
customerField.SetValue("John Smith");
roles.SetRoleFilled("Customer", true);
let canFillAfter = roles.CanFillRole("Seller");

let resultField = Api.CreateTextField([10, 70, 400, 92]);
page.AddObject(resultField);
resultField.SetValue("Seller can fill before Customer: " + canFillBefore + "; after: " + canFillAfter);