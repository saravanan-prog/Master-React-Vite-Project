const urls = {
    "products" : "/products",
    "users" : "/users",
    "products/:id": "/products/:id"
}

export const getEndpointUrl = (pathname) => {
    if(pathname.startsWith("products/")){
        return `https://fakestoreapi.com/` + urls[pathname.split('/')[0]] + `/` + pathname.split('/')[1]
    }

    
    return `https://fakestoreapi.com/` + urls[pathname]
}