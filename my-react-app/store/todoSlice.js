import { createSlice } from "@reduxjs/toolkit";
import { arrayMove } from "@dnd-kit/sortable";
import { nanoid } from "nanoid";
import { themeActions } from "./themeSlice";

const todoSlice = createSlice({
  name: "todoSlice",
  initialState: {
    items: [],
    theme: false,
  },
  reducers: {
    addItem(state, action) {
      state.items.unshift({
        itemText: action.payload,
        itemId: nanoid(),
        active: false,
      });
    },
    clearItem(state, action) {
      state.items = state.items.filter((el) => el.itemId !== action.payload);
    },
    changeActiveStateToChecked(state, action) {
      const item = state.items.find((el) => el.itemId === action.payload);
      if (item) item.active = true;
    },

    changeActiveStateToNone(state, action) {
      const item = state.items.find((el) => el.itemId === action.payload);
      if (item) item.active = false;
    },
    clearCompleted(state) {
      state.items = state.items.filter((el) => el.active !== true);
    },

    changeInRedux(state, action) {
      const { originalPos, newPosition } = action.payload;
      const newArray = arrayMove(state.items, originalPos, newPosition);
      state.items = newArray;
    },
    changeActiveFetchState(state) {
      state.activeFetch = true;
    },
    replaceItems(state, action) {
      state.items = action.payload.items;
    },
  },
});

export const todoSliceActions = todoSlice.actions;

export default todoSlice.reducer;

export function sendItems({ items, theme }) {
  return async (dispatch) => {
    try {
      const response = await fetch(
        "https://todo-71a5d-default-rtdb.firebaseio.com/cart.json",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ items, theme }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to send data!");
      }

      console.log("Data sent successfully!");
    } catch (error) {
      console.error("Sending data failed:", error);
    }
  };
}

export function getItems() {
  return async (dispatch) => {
    async function getData() {
      const response = await fetch(
        "https://todo-71a5d-default-rtdb.firebaseio.com/cart.json"
      );
      const data = await response.json();
      if (!response.ok) throw new Error("BAD REQUEST--- No Data Here");
      return data;
    }
    try {
      const finalData = await getData();
      console.log(finalData);
      if (!finalData)
        dispatch(todoSliceActions.replaceItems({ items: [], theme: false }));
      dispatch(themeActions.replaceTheme(finalData.theme))
      dispatch(
        todoSliceActions.replaceItems({
          items: finalData.items ? finalData.items : [],
          theme: finalData.theme,
        })
      );
    } catch (error) {
      console.error(error);
    }
  };
}
