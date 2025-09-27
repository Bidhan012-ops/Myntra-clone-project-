import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fatchitemactions } from "../store/fatchitemslice";
import { itemaction } from "../store/itemslice";
const Fatchitem = () => {
    const fatchstatus=useSelector(store=>store.fatchitem);
    const dispatch=useDispatch();
  useEffect(() => {
    if(fatchstatus.fatchdone) return;
     const controller = new AbortController();
  const signal = controller.signal;
  dispatch(fatchitemactions.fatchingitemstarted());
    fetch("http://localhost:8080/items", { signal })
      .then((res) => res.json())
      .then(( {items} ) => {
         dispatch(fatchitemactions.fatchitemdone());
        dispatch(fatchitemactions.fatchingitemended());
        dispatch(itemaction.addinitialitem(items));
      });
  }, [fatchstatus]);
  return <></>;
};

export default Fatchitem;
