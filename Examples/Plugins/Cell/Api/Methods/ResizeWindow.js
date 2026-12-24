const newWindow = new window.Asc.PluginWindow();
newWindow.show({
    url : 'modal.html',
    description : window.Asc.plugin.tr('Warning'),
    isVisual : true,
    isModal : true,
    EditorsSupport : ['word', 'cell', 'slide', 'pdf'],
    size : [392, 147]
});
window.Asc.plugin.button = function (id, windowId) {
    if (windowId) {
        window.Asc.plugin.executeMethod ("CloseWindow", [windowId]);
    }
};
window.Asc.plugin.executeMethod ("ResizeWindow", [newWindow.id, [500, 300], [392, 147], [800, 600]]);