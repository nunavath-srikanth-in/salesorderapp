sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/ui/model/Sorter",
    "sap/ui/model/json/JSONModel",
    "sap/ui/core/Fragment",
    "sap/m/MessageToast",
    "sap/m/MessageBox",
    "../model/formatter"
], (Controller, Filter, FilterOperator, Sorter, JSONModel, Fragment, MessageToast, MessageBox, formatter) => {
    "use strict";

    return Controller.extend("com.srikanth.salesorderapp.controller.list", {
        formatter: formatter,
        _bSortDescending: false,

        onSearch(oEvent) {
            const sQuery = oEvent.getParameter("newValue");
            const aFilters = sQuery ? [new Filter("ProductName", FilterOperator.Contains, sQuery)] : [];
            this.byId("productTable").getBinding("items").filter(aFilters);
        },

        onFilterStock(oEvent) {
            const sKey = oEvent.getParameter("selectedItem").getKey();
            let aFilters = [];
            if (sKey === "in") aFilters = [new Filter("UnitsInStock", FilterOperator.GT, 0)];
            if (sKey === "out") aFilters = [new Filter("UnitsInStock", FilterOperator.EQ, 0)];
            this.byId("productTable").getBinding("items").filter(aFilters);
        },

        onSort() {
            this._bSortDescending = !this._bSortDescending;
            this.byId("productTable").getBinding("items").sort(new Sorter("UnitPrice", this._bSortDescending));
        },

        onItemPress(oEvent) {
            const sID = oEvent.getSource().getBindingContext().getProperty("ProductID");
            this.getOwnerComponent().getRouter().navTo("RouteDetail", { ProductID: sID });
        },

        async onCreate() {
            this.getView().setModel(new JSONModel({
                ProductName: "", UnitPrice: "", UnitsInStock: "", QuantityPerUnit: "", CategoryID: 1
            }), "dialog");

            this._oDialog ??= await Fragment.load({
                id: this.getView().getId(),
                name: "com.srikanth.salesorderapp.view.CreateProduct",
                controller: this
            });
            this.getView().addDependent(this._oDialog);
            this._oDialog.open();
        },

        onCancelCreate() {
            this._oDialog.close();
        },

       onSaveCreate() {
    const oData = this.getView().getModel("dialog").getData();
    if (!oData.ProductName) {
        MessageBox.error("Product Name mandatory");
        return;
    }

    const oPayload = {
        ProductID: Math.floor(Math.random() * 90000) + 10000,
        ProductName: oData.ProductName,
        CategoryID: parseInt(oData.CategoryID) || 1,
        UnitPrice: (parseFloat(oData.UnitPrice) || 0).toFixed(2),
        UnitsInStock: parseInt(oData.UnitsInStock) || 0,
        UnitsOnOrder: parseInt(oData.UnitsOnOrder) || 0,
ReorderLevel: parseInt(oData.ReorderLevel) || 0,
        QuantityPerUnit: oData.QuantityPerUnit,
        Discontinued: false
    };

    const oModel = this.getView().getModel();
    oModel.setUseBatch(false);

    oModel.create("/Products", oPayload, {
        success: () => {
            MessageToast.show("Product created");
            this._oDialog.close();
        },
        error: (oError) => {
            console.log(oError);
            MessageBox.error(oError.responseText || oError.message || "Create failed");
        }
    });
}
    });
});