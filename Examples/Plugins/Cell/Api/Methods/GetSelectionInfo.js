// Get the description of the selected range and log its address, size and first row.

// The description says what is selected: a cell, a range, whole columns, a drawing, and where it is.

// Fill a range with values, select it and read the description of the selection.

window.Asc.plugin.callCommand(function() {
    let worksheet = Api.GetActiveSheet();
    worksheet.GetRange("B2:D5").SetValue([["Region", "Q1", "Q2"], ["North", 10, 12], ["South", 8, 9], ["West", 11, 7]]);
    worksheet.GetRange("B2:D5").Select();
}, false, true, function() {
    window.Asc.plugin.executeMethod("GetSelectionInfo", [], function(info) {
        if (info.type === "range")
            console.log(info.sheet + "!" + info.address + ": " + info.cols + " x " + info.rows + ", the first row is " + info.values[0].join(", "));
    });
});