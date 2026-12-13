import { BrowserRouter,Routes, Route } from "react-router-dom"
import Product from "./pages/product/product.page"
import ViewProductpage from "./pages/product/view-product/ViewProduct.page"
import Customer from "./pages/customers/Customer.page"
import CustomersPage from "./pages/customers/Customer.page"
import CustomerDetailsPage from "./pages/customers/view-customer/Customer.details.page"


export default function Router(){

    return (
        <div>
            <BrowserRouter>
                <Routes>
                    <Route 
                        index 
                        element = {<Product />} 
                    />

                    <Route 
                        path="products" 
                        element = {<Product />} 
                    />
                    <Route 
                        path = "viewFullProduct/:product-id"
                        element = {<ViewProductpage/>}
                    />
                    <Route 
                        path = "viewFullProduct/:product-id/:product-name"
                        element = {<ViewProductpage/>}
                    />

                    <Route 
                        path="customers" 
                        element = {<CustomersPage />} 
                    />
                    <Route 
                        path="customer-details" 
                        element = {<CustomerDetailsPage />} 
                    />



                    <Route path="customers" element = {<Customer />} />
                    <Route path="*" element = {<h1>404 Page Not Found</h1>} />

                </Routes>
            </BrowserRouter>
        </div>
    )
}