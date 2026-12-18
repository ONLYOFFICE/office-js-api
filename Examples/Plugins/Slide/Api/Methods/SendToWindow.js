// modalWindow is the window the plugin created with new window.Asc.PluginWindow(); modalWindow.id is its window ID.

window.Asc.plugin.executeMethod ("SendToWindow", [modalWindow.id, "onWindowMessage", {config: oConfig}]);