/**
 * @param {IClientAPI} clientAPI
 */
export default function Geticon(clientAPI) {
    let country = clientAPI.binding.Country;

    switch (country) {
        case 'DE':
            return '/CustomerApp/Images/germany.png';

        case 'US':
            return '/CustomerApp/Images/usa.png';

        case 'IN':
            return '/CustomerApp/Images/india.png';

        case 'JP':
            return '/CustomerApp/Images/japan.png';

        case 'FR':
            return '/CustomerApp/Images/france.png';

        case 'AR':
            return '/CustomerApp/Images/argentina.png';

        case 'CN':
            return '/CustomerApp/Images/china.png';

        case 'BR':
            return '/CustomerApp/Images/brazil.png';

        case 'MX':
            return '/CustomerApp/Images/mexico.png';

        case 'GB':
            return '/CustomerApp/Images/uk.png';

        case 'CA':
            return '/CustomerApp/Images/canada.png';

        case 'DK':
            return '/CustomerApp/Images/denmark.png';

        case 'ZA':
            return '/CustomerApp/Images/southafrica.png';

        case 'IT':
            return '/CustomerApp/Images/italy.png';

        case 'CH':
            return '/CustomerApp/Images/switzerland.png';

        case 'ES':
            return '/CustomerApp/Images/spain.png';

        case 'AT':
            return '/CustomerApp/Images/austria.png';

        default:
            return 'sap-icon://sap-logo';
    }
}