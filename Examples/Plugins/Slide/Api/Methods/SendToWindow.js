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
const oConfig = {text : 'Hello'};
window.Asc.plugin.executeMethod ("SendToWindow", [newWindow.id, "onWindowMessage", {config: oConfig}]);