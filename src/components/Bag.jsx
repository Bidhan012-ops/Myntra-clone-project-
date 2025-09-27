import { useSelector } from "react-redux";
import BagSummary from "./Bag-summary";
import Bagitem from "./Bagitem";
const Bag=()=>{
      const bagitem=useSelector(store=>store.Bagitems)
return(<>
    <main>
      <div className="bag-page">
        <div className="bag-items-container">
          {bagitem.map(item=> <Bagitem item={item}/>) }
        </div>
        <BagSummary/>
      </div>
    </main>
</>
)
}
export default Bag;