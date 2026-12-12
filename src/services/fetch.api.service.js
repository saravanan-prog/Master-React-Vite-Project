
const BaseUrl = `https://fakestoreapi.com/`

export const fetchApiService = async (pathUrl,method,payload,signal) => {

    const endPointUrl = BaseUrl + pathUrl

    var response = await fetch(endPointUrl,getOption(method,payload,signal))

    const responseData = await response.json()
    return responseData
}

const getOption = (method,payload,signal) =>{

    const option = {
        "method":method,
        "headers":{"Content-Type" : "application/json"}
    }
    if(method != "delete" && method != "get")
        option.body = JSON.stringify(payload)

    option.signal = signal
    
    return option
}