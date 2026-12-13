
import { BrowserRouter,Routes,Route } from "react-router-dom"
import Homepage from './pages/home/Home.page'
import Aboutpage from './pages/about/About.page'
import Contactpage from './pages/contact/Contact.page'
import Pagenotfound from './pages/pageNotFound/page.notfound'

import HeaderLayout from "./layout/HeaderLayout"
import ButtonLayout from "./layout/ButtonLayout"

export default function Router(){
    return(
        <>
            <BrowserRouter>
               <ButtonLayout />
                <Routes>
                    <Route 
                        index 
                        element = {<Homepage />} 
                    />

                    <Route 
                        path = "home"
                        element = {<Homepage />} 
                    />

                    <Route 
                        path = "about"
                        element = {<Aboutpage />} 
                    />

                    <Route 
                        path = "contact"
                        element = {<Contactpage />}
                    />

                    <Route 
                        path = {"*"}
                        element = {<Pagenotfound />} 
                    />

                </Routes>
                
            </BrowserRouter>

        </>
    )
}