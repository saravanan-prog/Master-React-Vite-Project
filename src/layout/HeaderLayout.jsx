
import { Link } from "react-router-dom"

export default function HeaderLayout() {

    return (
        <>
           <div className="cotainer">
                <Link to = {"/home"} >  Home </Link>
                <Link to = {"/about"} >   About </Link>
                <Link to = {"/contact"} > Contact </Link>
           </div>
        </>
    )
}