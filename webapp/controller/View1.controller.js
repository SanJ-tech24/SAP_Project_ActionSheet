sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], (Controller, messageToast) => {
    "use strict";

    return Controller.extend("app.projactionsheet.controller.View1", {
        onInit:function() {
            var oModel = this.getOwnerComponent().getModel(); 
            if (oModel) {
            oModel.setDefaultBindingMode("TwoWay");
    }
        },
        onButtonPress: function(oEvent){
            var oButton = oEvent.getSource();
            this.byId("actionSheet").openBy(oButton);
        },
        onItemPress:function(oEvent){
            var oItem=oEvent.getSource();
            console.log("Context", oItem);
            var oContext=oItem.getBindingContext();
            console.log("Context", oContext);
            if(!oContext)
            {
                messageToast.show("BindingIssue");
                return;
            }
            this.SelectedPath= oContext.getPath();
            console.log("Context", this.SelectedPath);
            this.byId("actionSheet").openBy(oItem);
        },
        onAccept: function(){
            var oModel = this.getView().getModel();
            oModel.setProperty(this.SelectedPath+"/status","Approved");
            oModel.refresh(true);
            messageToast.show("Approved");
        },
         onReject: function(){
            var oModel = this.getView().getModel();
            oModel.setProperty(this.SelectedPath+"/status","Rejected");
            oModel.refresh(true);
            messageToast.show("Rejected");
        },
         onEmail: function(){
            messageToast.show("Email sent");
        },
         onForward: function(){
            messageToast.show("Forwarded");
        },
         onDelete: function(){
            messageToast.show("Deleted");
        }
    });
});