import { useDispatch, useSelector } from "react-redux";
import { Bagitemacton } from "../store/Bagitemslice";
import { itemcountaction } from "../store/Bagitemslice";
const Homeitems=({item})=>{
    const  dispatch=useDispatch();
    const bagitems=useSelector(store=>store.Bagitems);
 const elementfound = bagitems.some((bagitem) => bagitem.id === item.id);
    const handleonclick=()=>{
    dispatch(Bagitemacton.ADD_ITEM(item));
    dispatch(itemcountaction.Add_count());
    }
  const handledeleteitem=()=>{
dispatch(Bagitemacton.DELETE_ITEM(item.id));
dispatch(itemcountaction.Delete_count());
  }
    return <div className="item-container">
      <img className="item-image" src={item.image} alt="item image"/>
      <div className="rating">
          {item.rating.stars} ⭐ | {item.rating.count}
      </div>
      <div className="company-name">{item.company}</div>
      <div className="item-name">{item.item_name}</div>
      <div className="price">
          <span className="current-price">Rs {item.current_price}</span>
          <span className="original-price">Rs {item.original_price}</span>
          <span className="discount">({item.discount_percentage}% OFF)</span>
      </div>
      {elementfound?<button type="button" class="btn btn-danger btn-add-bag" onClick={handledeleteitem}>Remove from bag</button>:<button className="btn-add-bag" onClick={handleonclick}>Add to Bag</button>} 
    </div>
}
export default Homeitems;