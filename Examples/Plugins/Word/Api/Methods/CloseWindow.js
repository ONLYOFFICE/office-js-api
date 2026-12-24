const newWindow = new window.Asc.PluginWindow();
newWindow.show({
    url : 'modal.html',
    description : window.Asc.plugin.tr('Warning'),
    isVisual : true,
    isModal : true,
    EditorsSupport : ['word', 'cell', 'slide', 'pdf'],
    size : [392, 147],
    buttons : [{text : window.Asc.plugin.tr('Close'), primary : true}]
});
window.Asc.plugin.button = function (id, windowId) {
    if (windowId) {
        window.Asc.plugin.executeMethod ("CloseWindow", [windowId]);
    }
};