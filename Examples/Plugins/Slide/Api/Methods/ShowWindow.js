const newWindow = new window.Asc.PluginWindow();

let variation = {
    url : new URL('modal.html', location.href).href + '?windowID=' + newWindow.id,
    description : window.Asc.plugin.tr('Warning'),
    isVisual : true,
    isModal : true,
    EditorsSupport : ['word', 'cell', 'slide', 'pdf'],
    size : [350, 100],
    buttons : [
        {
            'text': window.Asc.plugin.tr('Yes'),
            'primary': true
        },
        {
            'text': window.Asc.plugin.tr('No'),
            'primary': false
        }
    ]
};
window.Asc.plugin.executeMethod ("ShowWindow", [newWindow.id, variation]);
window.Asc.plugin.button = function (id, windowId) {
    if (windowId) {
        window.Asc.plugin.executeMethod ("CloseWindow", [windowId]);
    }
};