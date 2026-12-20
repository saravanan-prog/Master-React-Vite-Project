
const BASEURL = import.meta.env.VITE_BASE_ENOINT_URL

export const fetchApicall = async (pathname, method, payload,signal) => {

  const response = await fetch(
    BASEURL + pathname,
    getOption(method, payload,signal)
  )
  const responseData = await response.json()
  return responseData
}


const getOption = (method, payload) => {

  const option = {
    method: method,
    headers: {
      "Content-Type": "application/json"
    },
  }

  if (method === "post" && method === "put")
    option.body = JSON.stringify(payload)

  option.signal = signal


  return option
}

