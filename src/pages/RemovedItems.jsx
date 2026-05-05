import { useSelector, useDispatch } from "react-redux";
import { fetchRemoved } from "../actions";
import { useEffect } from "react";
const RemovedItems = () => {
  const dispatch = useDispatch();
  const removedItems = useSelector((state) => state.removedItems);
  const totalRemoved = removedItems.reduce(
    (acc, curr) => acc + parseFloat(curr.itemQuantity),
    0,
  );
  useEffect(() => {
    dispatch(fetchRemoved());
  }, []);
  return (
    <div className="container my-3">
      <h2>Removed Items</h2>
      <h5 className="my-4">Total Removed Items: {totalRemoved}</h5>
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
