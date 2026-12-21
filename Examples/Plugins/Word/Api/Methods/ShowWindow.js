// The windowID parameter in the URL connects the window page to the plugin.

let modalWindow = new window.Asc.PluginWindow();
let variation = {
    url : location.href.replace(file, 'modal.html') + '?windowID=' + modalWindow.id,
    description : window.Asc.plugin.tr('Warning'),
    isVisual : true,
    isModal : true,
    EditorsSupport : ['word', 'cell', 'slide'],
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
window.Asc.plugin.executeMethod ("ShowWindow", [modalWindow.id, variation]);