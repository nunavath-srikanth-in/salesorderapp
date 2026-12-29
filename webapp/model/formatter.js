sap.ui.define([], () => {
    "use strict";
    return {
        price(sPrice) {
            return sPrice ? "$" + parseFloat(sPrice).toFixed(2) : "";
        },
        stockStatus(iStock) {
            if (iStock > 20) return "In Stock";
            if (iStock > 0) return "Low Stock";
            return "Out of Stock";
        },
        stockState(iStock) {
            if (iStock > 20) return "Success";
            if (iStock > 0) return "Warning";
            return "Error";
        }
    };
});