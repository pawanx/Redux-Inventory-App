export const addInventory = (entry) => async (dispatch) => {
  console.log("Adding to Storage:", entry);
  try {
    const response = await fetch(
      "https://inventory-storage-app-backend-student-neog.replit.app/add-to-store",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(entry),
      },
    );

    const data = await response.json();

    dispatch({ type: "ADD_TO_STORE", payload: data });
  } catch (error) {
    console.error("Error while adding inventory", error);
  }
};

export const removeFromInventory = (entry) => async (dispatch) => {
  try {
    const response = await fetch(
      "https://inventory-storage-app-backend-student-neog.replit.app/remove-from-store",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(entry),
      },
    );

    const data = await response.json();

    dispatch({ type: "REMOVE_FROM_STORE", payload: data });

    console.log("Remove from Inventory Data is :", data);
  } catch (error) {
    console.error("Error while removing from inventory", error);
  }
};

export const fetchInventory = () => async (dispatch) => {
  try {
    const response = await fetch(
      "https://inventory-storage-app-backend-student-neog.replit.app/storage-items",
    );
    const data = await response.json();
    console.log("INVENTORY DATA: ", data);

    dispatch({ type: "FETCH_INVENTORY", payload: data });
  } catch (error) {
    console.error("Error while fetching inventory", error);
  }
};

export const fetchRemoved = () => async (dispatch) => {
  try {
    const response = await fetch(
      "https://inventory-storage-app-backend-student-neog.replit.app/dispatched-from-store",
    );
    const data = await response.json();

    dispatch({ type: "FETCH_REMOVED_ITEMS", payload: data });
  } catch (error) {
    console.error("Error while fetching removed inventory", error);
  }
};
