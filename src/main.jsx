import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Route, RouterProvider , createBrowserRouter, createRoutesFromElements } from 'react-router-dom'
import Home from './components/Home/Home.jsx'
import About from './components/About/About.jsx'
import Contect from './components/Home/Contect.jsx'
import News from './components/Home/News.jsx'
import Company from './components/About/Company.jsx'
import Team from './components/About/Team.jsx'
import User from './components/User/User.jsx'


const router=createBrowserRouter([
  {
    path:"/",
    element:<App/>,
    children:[
      {path:"",element:<Home/>,
        children:[
          {path:"Contect",element:<Contect/>},
          {path:"News",element:<News/>}
        ]
      },
      {path:"About",element:<About/>, 
        children:[
        {path:"Company",element:<Company/>},
          {path:"Team",element:<Team/>}
      ]},
      // {path:"User/:userid/:Username",element:<User/>} for UseParas in this compalsory the parametre
      {path:"User", loader:({params,request})=>{ console.log("parameters:",params.uerid);
        console.log(request) //in this call api , and fech data , and use this dtaa in component using the data=useLoaderData() in user.jsx//=> loader:{dataFetch}
      } ,element:<User/>} // this for Useserchparams() in this when serch the url then add this=>http://localhost:5174/User?userid=2&Username=Radha in this optional paramert passs or not
    ]
  }
]);
// const router=createBrowserRouter(
//   createRoutesFromElements(
//     <Route path="/" element={<App/>}>
//       <Route path="" element={<Home/>}/>
//       <Route path="" element={<About/>}/>
//     </Route>
//   )
// )
createRoot(document.getElementById('root')).render(
  <StrictMode>
    
    
    <RouterProvider router={router}/>
  </StrictMode>,
)
