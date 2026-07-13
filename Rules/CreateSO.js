/**
 * @param {IClientAPI} clientAPI
 */
export default async function CreateSO(clientAPI) {

    try {

        // CREATE CUSTOMER
        const customerResult = await clientAPI.executeAction(
            '/CustomerApp/Actions/Create_Customer.action'
        );

        // GET CUSTOMER DATA
        const customerData = JSON.parse(customerResult.data);

        // FETCH READLINK
        const customerReadLink = customerData['@odata.readLink'];

        // CREATE SALES ORDER
        await clientAPI.executeAction({

            "Name": "/CustomerApp/Actions/CreateNew_SalesOrder.action",

            "Properties": {

                "ParentLink": {

                    "Property": "SalesOrders",

                    "Target": {

                        "Service": "/CustomerApp/Services/com_sap_edm_sampleservice_v4.service",

                        "EntitySet": "Customers",

                        "ReadLink": customerReadLink
                    }
                }
            }
        });

    } catch (error) {

        return clientAPI.executeAction({
            "Name": "/CustomerApp/Actions/GenericMessageBox.action",
            "Properties": {
                "Message": error.toString()
            }
        });
    }
}