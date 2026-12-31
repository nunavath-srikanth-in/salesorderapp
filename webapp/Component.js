sap.ui.define([
    "sap/ui/core/UIComponent",
    "com/srikanth/productcatalog/model/models",
    "com/srikanth/productcatalog/localService/mockserver"
], (UIComponent, models, mockserver) => {
    "use strict";

    return UIComponent.extend("com.srikanth.productcatalog.Component", {
        metadata: {
            manifest: "json",
            interfaces: [
                "sap.ui.core.IAsyncContentCreation"
            ]
        },

        init() {
            // call the base component's init function
            if (new URLSearchParams(window.location.search).get("mock") === "true") {
    mockserver.init();
}
            UIComponent.prototype.init.apply(this, arguments);

            // set the device model
            this.setModel(models.createDeviceModel(), "device");

            // enable routing
            this.getRouter().initialize();
        }
    });
});