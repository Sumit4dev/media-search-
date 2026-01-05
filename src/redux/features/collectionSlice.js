import { createSlice } from "@reduxjs/toolkit";
import { toast , Slide } from "react-toastify";

const initialState = {
  items: JSON.parse(localStorage.getItem("collection")) || [],
};

const collectionSlice = createSlice({
  name: "collection",
  initialState,
  reducers: {
    addCollections(state, actions) {
      const alreadyExists = state.items.find(
        (item) => item.id == actions.payload.id
      );

      if (!alreadyExists) {
        state.items.push(actions.payload);
        localStorage.setItem("collection", JSON.stringify(state.items));
      }
    },

    removeCollections(state, actions) {
      state.items = state.items.filter(
        (item) => item.id !== actions.payload.id
      );

      localStorage.setItem("collection", JSON.stringify(state.items));
    },

    clearCollections(state) {
      state.items = [];
      localStorage.setItem("collection", JSON.stringify(state.items));
    },

    addedToast() {
      toast.success("Added to collection ✅", {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: 0,
        theme: "dark",
        transition: Slide,
      });
    },

    removeToast() {
      toast.error("Removed from collection ❌", {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: 0,
        theme: "dark",
        transition: Slide,
      });
    },
  },
});

export const {
  addCollections,
  removeCollections,
  clearCollections,
  addedToast,
  removeToast,
} = collectionSlice.actions;

export default collectionSlice.reducer;
