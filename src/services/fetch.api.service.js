
const baseUrl = "https://fakestoreapi.com/"

export const fetchApiCall = async (pathname,method,payload,signal) => {

   const response = await fetch(
            baseUrl + pathname,
            getOption(
                method.toLowerCase(),
                payload,
                signal
            )
    )

   return  await response.json()
   
}


const getOption = (method,payload,signal) => {

    const option  = {
        "method": method,
        "headers":{
            "Content-Type" : "application/json"
        }
    }

    if(payload !=undefined && (method =="post" || method =="put" ))
        option.body = JSON.stringify(payload)


    option.signal = signal

    return option
}
