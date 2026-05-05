import { createStore, applyMiddleware } from "redux";
import { thunk } from "redux-thunk";
import InventoryReducer from "./inventoryReducer";

const store = createStore(InventoryReducer, applyMiddleware(thunk));

export default store;
