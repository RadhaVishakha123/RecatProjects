import { Outlet } from "react-router-dom"
export default function About(){
    return(
        <>
        <div className="flex justify-center w-full h-40 bg-blue-300 pt-4 px-4 mt-7">
            <h1>
                <Outlet/>
            </h1>
        </div>

        </>
    )
}