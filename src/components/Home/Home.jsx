import { Link } from "react-router-dom"
import { Outlet } from "react-router-dom"
export default function Home(){
    return(
        <>
        <div className=" flex-row justify-center w-full h-80 bg-blue-300  pt-4 px-4 mt-6">
            <h1 className=" text-center text-2xl mt-6">Home page</h1>

                
                <nav className=" text-center">
                   <Link to="Contect">Contect</Link> | <Link to="News">News</Link>
                </nav>
                <div className=""><Outlet/></div>
            
        </div>
        </>
    )
}