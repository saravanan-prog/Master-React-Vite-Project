import { Container } from "react-bootstrap"
import { BrowserRouter,Routes,Route } from "react-router-dom"
import {lazy,Suspense} from 'react'

const HomePage  = lazy(()=>import('./pages/Home.page'))
const AboutPage = lazy(()=>import('./pages/About.page'))




export default function Router(){

    return (
        <Container>
           <Suspense fallback={<h1>Loading....</h1>}>

             <BrowserRouter>
                <Routes>
                    <Route index element={<HomePage/>} />
                     <Route path="about" element={<AboutPage/>} />
                </Routes>
             </BrowserRouter>
           </Suspense>
        </Container>
    )
}
