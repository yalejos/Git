sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel" // Importa JSONModel
], function (Controller: { extend: (arg0: string, arg1: {
    [x: string]: any; onInit: () => void; 
}) => any; }, JSONModel: new (arg0: { Users: { ID: number; FullName: string; Location: string; Email: string; PhoneNumber: string; }[]; }) => any) {
    "use strict";

    return Controller.extend("<nombre_de_la_app>.controller.Main", {

        onInit: function () {
            // 1. Define los datos de ejemplo para la tabla
            var aUsersData = {
                Users: [
                    {
                        ID: 1001,
                        FullName: "Alice Johnson",
                        Location: "New York",
                        Email: "alice.j@ejemplo.com",
                        PhoneNumber: "+1-555-1234"
                    },
                    {
                        ID: 1002,
                        FullName: "Bob Smith",
                        Location: "London",
                        Email: "bob.s@ejemplo.com",
                        PhoneNumber: "+44-20-7946-0958"
                    },
                    {
                        ID: 1003,
                        FullName: "Carlos Gomez",
                        Location: "Madrid",
                        Email: "carlos.g@ejemplo.com",
                        PhoneNumber: "+34-91-123-4567"
                    }
                    // Agrega más objetos de usuario aquí...
                ]
            };

            // 2. Crea el modelo JSON
            var oUserModel = new JSONModel(aUsersData);

            // 3. Carga el modelo a nivel de componente/vista con el nombre 'dataModel'
            // Este nombre debe coincidir con el utilizado en el binding de la vista: {dataModel>/Users}
            this.getView().setModel(oUserModel, "dataModel");

            // Si el modelo es el principal, usaría: this.getView().setModel(oUserModel);
        }
    });
});