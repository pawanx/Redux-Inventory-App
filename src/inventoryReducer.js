const initialState = {
  inventory: [],
  removedItems: [],
};

const InventoryReducer = (state = initialState, action) => {
  switch (action.type) {
    case "FETCH_INVENTORY":
      return {
        ...state,
        inventory: action.payload,
      };
    case "FETCH_REMOVED_ITEMS":
      return {
        ...state,
        removedItems: action.payload,
      };
    case "ADD_TO_STORE":
      return {
        ...state,
        inventory: [...state.inventory, action.payload],
      };
    case "REMOVE_FROM_STORE":
      return {
        ...state,
        removedItems: [...state.removedItems, action.payload],
      };
    default:
      return state;
  }
};

export default InventoryReducer;
