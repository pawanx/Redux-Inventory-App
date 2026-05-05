import { useSelector, useDispatch } from "react-redux";
import { fetchRemoved } from "../actions";
import { useEffect } from "react";
const RemovedItems = () => {
  const dispatch = useDispatch();
  const removedItems = useSelector((state) => state.removedItems);

  useEffect(() => {
    dispatch(fetchRemoved());
  }, []);
  return (
    <div className="container my-3">
      <h2>Removed Items</h2>
      <ul className="list-group mt-4">
        {removedItems.map((item, index) => (
          <li key={index} className="list-group-item">
            {item.itemName} : {item.itemQuantity}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RemovedItems;
