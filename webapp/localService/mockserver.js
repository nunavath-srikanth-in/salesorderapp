sap.ui.define([
    "sap/ui/core/util/MockServer"
], (MockServer) => {
    "use strict";
    return {
        init() {
            const oMockServer = new MockServer({
                rootUri: "/V2/Northwind/Northwind.svc/"
            });
            MockServer.config({ autoRespond: true, autoRespondAfter: 500 });
            const sPath = sap.ui.require.toUrl("com/srikanth/productcatalog/localService");
            oMockServer.simulate(sPath + "/metadata.xml", {
                sMockdataBaseUrl: sPath + "/mockdata",
                bGenerateMissingMockData: true
            });
            oMockServer.start();
        }
    };
});