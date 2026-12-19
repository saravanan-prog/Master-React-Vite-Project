import { Container } from "react-bootstrap"
import { BrowserRouter,Routes,Route } from "react-router-dom"


import HomePage from "./pages/home/Home.page"
import AboutPage from './pages/about/About.page'
import ContactPage from './pages/contact/Contact.page'
import PageNotFound from "./pages/page.notfound"


export default function Router(){

    return (
        <Container>
            <BrowserRouter>
                
                <Routes>
                    <Route index element = { <AboutPage /> } />
                    <Route path="home" element= { <HomePage /> } />
                    <Route path="about" element= { <AboutPage /> } />
                    <Route path="contact" element= { <ContactPage /> } />
                    <Route path="*" element= { <PageNotFound /> } />
                </Routes>
            </BrowserRouter>
        </Container>
    )
}