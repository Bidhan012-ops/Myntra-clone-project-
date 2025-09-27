import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import "bootstrap/dist/css/bootstrap.min.css"
import Bag from './components/Bag.jsx'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import Main from './components/Hero.jsx'
import  {Provider} from 'react-redux'
import myntrastore from './store/Index.js'
const router=createBrowserRouter([
  {path:"/",element:<App/>,children:[
    {path:"/",element:<Main/>},
    {path:"bag",element:<Bag/>}
  ]}
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={myntrastore}>
    <RouterProvider router={router}></RouterProvider>
    </Provider>
  </StrictMode>,
)
