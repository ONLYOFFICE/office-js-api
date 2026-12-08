// Keep the common list of review changes and comments up to date in the plugin.

// The list consists of the paragraphs and tables with review changes or comments, and each update carries the full list of items of one element.

// Apply the updates in the received order: the first event after subscribing starts with the "Clear" update followed by the "Add" updates for the whole list.

let list = [];
window.Asc.plugin.attachEditorEvent("onReviewOutlineUpdate", function(updates) {
    for (let i = 0; i < updates.length; i++) {
        let update = updates[i];
        if ("Clear" === update.Type) {
            list = [];
        } else if ("Add" === update.Type) {
            list.splice(update.Index, 0, {id: update.ElementId, items: update.Items});
        } else if ("Remove" === update.Type) {
            list.splice(update.Index, 1);
        } else {
            let element = list.find(function(item) { return item.id === update.ElementId; });
            if (element)
                element.items = update.Items;
        }
    }

    let count = list.reduce(function(sum, element) { return sum + element.items.length; }, 0);
    console.log("Review changes and comments: " + count);
});