import { useState } from "react";
import { useDispatch } from "react-redux";
import { addInventory, removeFromInventory } from "../actions";

const AddNewItemForm = () => {
  const [itemName, setItemName] = useState("");
  const [itemQuantity, setItemQuantity] = useState("");
  const [entryType, setEntryType] = useState("addToStorage");
  const dispatch = useDispatch();

  const handleAddEntry = (e) => {
    if (!itemName || !itemQuantity || !entryType) {
      alert("Fill the form properly.");
      return;
    }
    e.preventDefault();

    if (entryType === "addToStorage") {
      dispatch(
        addInventory({
          itemName,
          itemQuantity: parseFloat(itemQuantity),
          entryType,
        }),
      );
    } else {
      dispatch(
        removeFromInventory({
          itemName,
          itemQuantity: parseFloat(itemQuantity),
          entryType,
        }),
      );
    }
    setItemName("");
    setItemQuantity("");
    setEntryType("addToStorage");
  };

  return (
    <div className="container">
      <h2 className="my-3">Add new Item Form</h2>
      <label htmlFor="itemName" className="form-label">
        Item Name:
      </label>
      <input
        type="text"
        className="form-control"
        value={itemName}
        onChange={(e) => setItemName(e.target.value)}
      />
      <label htmlFor="itemQuantity" className="form-label">
        Item Quantity:{" "}
      </label>
      <input
        type="number"
        className="form-control"
        value={itemQuantity}
        onChange={(e) => setItemQuantity(e.target.value)}
      />
      <label htmlFor="entryType" className="form-label">
        Entry Type
      </label>
      <select
        name="entryType"
        id="entryType"
        className="form-select w-25 mb-3"
        value={entryType}
        onChange={(e) => setEntryType(e.target.value)}
      >
        <option value="addToStorage">Add To Storage</option>
        <option value="removedFromStorage">Removed From Storage</option>
      </select>
      <button className="btn btn-primary" onClick={handleAddEntry}>
        Add Item Data
      </button>
    </div>
  );
};

export default AddNewItemForm;
