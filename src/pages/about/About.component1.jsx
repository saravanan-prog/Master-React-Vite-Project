import AboutComponent2 from "./About.component2";

export default function AboutComponent1(){

    return(
        <>
            <div className="container">
                <p>Component 1</p>
                <button onClick ={()=>setComponent1State("XXXX")}> Send data </button>
                <AboutComponent2 />
            </div>
        
        </>
    )
}