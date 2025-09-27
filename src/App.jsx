import './index.css'
import Header from './components/Header'
import Footer from './components/Footer'
import Fatchitem from './components/Fatchitem'
import { Outlet } from 'react-router-dom'
import { useSelector } from 'react-redux'
import Spinner from './components/Spinner'
function App() {
const {currentlyfatching}=useSelector(store=>store.fatchitem)
  
return (
    <>
    <Header></Header>
    <Fatchitem/>
    {currentlyfatching ?<Spinner/>:<Outlet></Outlet>}
    <Footer></Footer>
    </>
  )
}

export default App
