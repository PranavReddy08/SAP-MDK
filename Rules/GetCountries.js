/**
 * @param {IClientAPI} clientAPI
 */
export default function GetCountries(clientAPI) {

    const countryMap = {
        DE: 'Germany',
        US: 'United States',
        IN: 'India',
        JP: 'Japan',
        FR: 'France',
        AR: 'Argentina',
        CN: 'China',
        BR: 'Brazil',
        MX: 'Mexico',
        GB: 'United Kingdom',
        CA: 'Canada',
        DK: 'Denmark',
        ZA: 'South Africa',
        IT: 'Italy',
        CH: 'Switzerland',
        ES: 'Spain',
        AT: 'Austria'
    };

    return clientAPI.read(
        '/CustomerApp/Services/com_sap_edm_sampleservice_v4.service',
        'Customers',
        [],
        '$select=Country'
    ).then(result => {

        let seen = new Set();
        let items = [];

        for (let i = 0; i < result.length; i++) {
            let code = result.getItem(i).Country;

            if (code && !seen.has(code)) {
                seen.add(code);

                items.push({
                    DisplayValue: countryMap[code] || code,
                    ReturnValue: code
                });
            }
        }

        return items.sort((a, b) =>
            a.DisplayValue.localeCompare(b.DisplayValue)
        );
    });
}