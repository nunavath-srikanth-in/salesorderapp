sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/Fragment",
    "sap/m/MessageToast",
    "sap/m/MessageBox",
    "../model/formatter"
], (Controller, Fragment, MessageToast, MessageBox, formatter) => {
    "use strict";

    return Controller.extend("com.srikanth.productcatalog.controller.Detail", {
        formatter: formatter,

        onInit() {
            this.getOwnerComponent().getRouter()
                .getRoute("RouteDetail")
                .attachPatternMatched(this._onMatched, this);
        },

        _onMatched(oEvent) {
            const sID = oEvent.getParameter("arguments").ProductID;
            this.getView().bindElement({ path: "/Products(" + sID + ")" });
        },

        onNavBack() {
            this.getOwnerComponent().getRouter().navTo("Routelist");
        },

        async onEdit() {
            this._oEditDialog ??= await Fragment.load({
                id: this.getView().getId(),
                name: "com.srikanth.productcatalog.view.EditProduct",
                controller: this
            });
            this.getView().addDependent(this._oEditDialog);
            this._oEditDialog.bindElement(this.getView().getBindingContext().getPath());
            this._oEditDialog.open();
        },

        onCancelEdit() {
            this.getView().getModel().resetChanges();
            this._oEditDialog.close();
        },

        onSaveEdit() {
            this.getView().getModel().submitChanges({
                success: () => {
                    MessageToast.show("Product updated");
                    this._oEditDialog.close();
                },
                error: () => MessageBox.error("Update failed. Northwind is read-only.")
            });
        },

        onDelete() {
            const sPath = this.getView().getBindingContext().getPath();
            MessageBox.confirm("Delete this product?", {
                onClose: (sAction) => {
                    if (sAction !== MessageBox.Action.OK) return;
                    this.getView().getModel().remove(sPath, {
                        success: () => {
                            MessageToast.show("Product deleted");
                            this.onNavBack();
                        },
                        error: () => MessageBox.error("Delete failed. Northwind is read-only.")
                    });
                }
            });
        }
    });
});