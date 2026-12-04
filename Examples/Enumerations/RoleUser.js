// Create the information about the user who filled in a role.

// Pass it to the SetRoleFilled method to save the user in the form.

// Mark the Customer role as filled by the specified user.

let user = {"name": "John Smith", "id": "uid-1", "email": "john.smith@example.com"};
formRoles.SetRoleFilled("Customer", true, user);