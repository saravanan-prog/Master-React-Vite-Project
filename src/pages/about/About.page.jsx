import AboutComponent1 from "./About.component1";
import AboutContext from "../../context-store/About.context";

export default function AboutPage(){

    return(
        <>
            <div className="container">
                <h1>About Page</h1>
            </div>
            <div>
                <AboutContext>
                    <AboutComponent1 />
                </AboutContext>
                
            </div>
        </>
    )
}