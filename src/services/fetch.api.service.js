import { getEndpointUrl } from "./url.service"

export const fetchApiService = async (pathname,method,payload,signal) => {

    const endPointUrl = getEndpointUrl(pathname)

    if(method.toLowerCase() !=="post" && method.toLowerCase() !=="put" )
        var response = await fetch(endPointUrl,getOption(method,undefined,signal))
    else
        var response = await fetch(endPointUrl,getOption(method,payload,signal))

    return await response.json()
}

const getOption = (method,payload,signal) => {

    const headers = {
        "method" : method,
        "headers" : {
            "Content-Type" :"application/json"
        }
    }

    if(payload !=undefined && (method=="post" || method=="put" ))
        headers.body = JSON.stringify(payload)

    headers.signal = signal
    return headers

}