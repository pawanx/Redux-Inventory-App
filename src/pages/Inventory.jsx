import { useSelector, useDispatch } from "react-redux";
import { fetchInventory } from "../actions";
import { useEffect } from "react";
const Inventory = () => {
  const dispatch = useDispatch();
  const inventory = useSelector((state) => state.inventory);

  useEffect(() => {
    dispatch(fetchInventory());
  }, []);
  return (
    <div className="container my-3">
      <h2>Inventory</h2>
      <ul className="list-group mt-3">
        {inventory.map((item, index) => (
          <li key={index} className="list-group-item">
            {item.itemName}: {item.itemQuantity}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Inventory;
