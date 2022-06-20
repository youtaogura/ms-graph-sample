import { graphConfig } from "./authConfig";
import dayjs from 'dayjs';

/**
 * Attaches a given access token to a MS Graph API call. Returns information about the user
 * @param accessToken 
 */
export async function callMsGraph(accessToken) {
    const headers = new Headers();
    const bearer = `Bearer ${accessToken}`;

    headers.append("Authorization", bearer);

    const options = {
        method: "GET",
        headers: headers
    };

    return fetch(graphConfig.graphMeEndpoint, options)
        .then(response => response.json())
        .catch(error => console.log(error));
}

export async function fetchFileListInDrive(accessToken) {
    const headers = new Headers();
    const bearer = `Bearer ${accessToken}`;

    headers.append("Authorization", bearer);

    const options = {
        method: "GET",
        headers: headers
    };

    return fetch(`${graphConfig.graphMeEndpoint}/drive/root/children`, options)
        .then(response => response.json())
        .catch(error => console.log(error));
}

export async function copyFile(accessToken, originalItem) {
    const headers = new Headers();
    const bearer = `Bearer ${accessToken}`;

    headers.append("Authorization", bearer);
    headers.append("Content-Type", "application/json");

    function devideExt(name) {
        const extPos = name.lastIndexOf('.')
        return [name.substring(0, extPos), name.substring(extPos + 1)]
    }

    const options = {
        method: "POST",
        headers: headers,
        body: JSON.stringify({
          name: `${devideExt(originalItem.name)[0]}_copy_${dayjs().format('YYYYMMDDHHmmss')}.${devideExt(originalItem.name)[1]}`,
          parentReference: {
            driveId: originalItem.parentReference.driveId,
            id: originalItem.parentReference.id,
          }
        })
    };

    return fetch(`${graphConfig.graphMeEndpoint}/drive/items/${originalItem.id}/copy`, options)
        .then(response => response.json())
        .catch(error => console.log(error));
}