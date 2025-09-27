import { IoMdPerson } from "react-icons/io";
import { FaHeartCirclePlus } from "react-icons/fa6";
import { FaShoppingBag } from "react-icons/fa"
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
const Header=()=>{
    const count=useSelector(store=>store.Bagitemcount);
return (<header>
        <div className="logo_container">
            <a href="#"><img className="myntra_home" src="../images/myntra_logo.webp" alt="Myntra Home"/></a>
        </div>
        <nav className="nav_bar">
            <a href="#">Men</a>
            <a href="#">Women</a>
            <a href="#">Kids</a>
            <Link href="/">Home & Living</Link>
            <a href="#">Beauty</a>
            <a href="#">Studio <sup>New</sup></a>
        </nav>
        <div className="search_bar">
            <span className="material-symbols-outlined search_icon">search</span>
            <input className="search_input" placeholder="Search for products, brands and more"/>
        </div>
        <div className="action_bar">
            <div className="action_container">
                <IoMdPerson/>
                <span className="action_name">Profile</span>
            </div>

            <div className="action_container">
                <FaHeartCirclePlus/>
                <span className="action_name">Wishlist</span>
            </div>

            <div className="action_container">
                <FaShoppingBag/>
             <Link to='bag' className="Link"><span to="bag" className="action_name">Bag</span></Link>
                <span className="bag-item-count">{count}</span>
            </div>
        </div>
    </header>)
}
export default Header;