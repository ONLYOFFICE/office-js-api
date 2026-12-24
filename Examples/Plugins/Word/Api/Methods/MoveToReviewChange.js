// Select the review change with the specified ID and move the cursor to it.

// Take the ID from the items of the onReviewOutlineUpdate event, it is valid until the next update of the paragraph or table with this change.

// Nothing happens if the review change with this ID no longer exists.

Editor.MoveToReviewChange("12", true);