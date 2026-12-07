const baseURL = `https://fakestoreapi.com/`

export const fetchApiService = async (pathname,method,payload,signal) => {

    const endPointUrl = baseURL + pathname

    var response = await fetch(
        endPointUrl,
        getOption( 
            method, 
            payload ?? {},
            signal

        )
    )

    return await response.json()
}

const getOption = (method,payload,signal) => {
    
    
    const headers = {
        "method" : method,
        "headers" : {
            "Content-Type" :"application/json"
        }
    }

    if(payload != {} && (method=="post" || method=="put" ))
        headers.body = JSON.stringify(payload)

    headers.signal = signal
    return headers

}