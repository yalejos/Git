sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], function (Controller: { extend: (arg0: string, arg1: {
    [x: string]: any; onInit: () => void; 
}) => any; }, JSONModel: new (arg0: { tuModelo: { ID: string; FullName: string; Location: string; Email: string; PhoneNumber: string; }[]; }) => any) {
    "use strict";

    return Controller.extend("com.ya.git.Main", {
        onInit: function () {
            // Crear un modelo de ejemplo
            var oData = {
                tuModelo: [
                    { ID: "1", FullName: "Juan Pérez", Location: "Madrid", Email: "juan.perez@example.com", PhoneNumber: "123456789" },
                    { ID: "2", FullName: "Ana García", Location: "Barcelona", Email: "ana.garcia@example.com", PhoneNumber: "987654321" }
                    // Agrega más datos según sea necesario
                ]
            };

            var oModel = new JSONModel(oData);
            this.getView().setModel(oModel);
        }
    });
});