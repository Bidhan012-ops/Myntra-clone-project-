import Homeitems from './Home'
import {useSelector} from 'react-redux'
const Main=()=>{
     const items=useSelector(store=>store.items);
    return <main>
        <div className="items-container">
           { items.map(item=><Homeitems key={item.id} item={item}></Homeitems>)}
        </div>
    </main>
}
export default Main;