import { useSelector, useDispatch } from "react-redux";
import { fetchInventory, fetchRemoved } from "../actions";
import { useEffect } from "react";
const RemainingItems = () => {
  const dispatch = useDispatch();
  const storage = useSelector((state) => state.inventory);
  const removed = useSelector((state) => state.removedItems);

  const totalStorage = storage.reduce(
    (acc, curr) => acc + parseFloat(curr.itemQuantity),
    0,
  );
  const totalRemoved = removed.reduce(
    (acc, curr) => acc + parseFloat(curr.itemQuantity),
    0,
  );
  const totalRemaining = totalStorage - totalRemoved;

  useEffect(() => {
    dispatch(fetchInventory());
    dispatch(fetchRemoved());
  }, [dispatch]);
  return (
    <div className="container my-3">
      <h2>Remaining Items in inventory</h2>
      <hr />
      <h5>Inventory Total : {totalRemaining}</h5>
    </div>
  );
};

export default RemainingItems;
