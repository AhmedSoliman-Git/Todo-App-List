import { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { todoSliceActions } from "../../store/todoSlice";
import classes from "./Item.module.css";
export default function Item() {
  const itemText = useRef();
  const dispatch = useDispatch();
  const act = useSelector((state) => state.todoReducer.activeFetch);
  const [initalState, setInitailState] = useState(false);
  const theme = useSelector((state) => state.todoTheme.theme);
  function addItem() {
    if (!itemText.current.value) {
      setInitailState(true);
    } else if (itemText.current.value) {
      dispatch(todoSliceActions.addItem(itemText.current.value));
      dispatch(todoSliceActions.changeActiveFetchState());
      console.log(act);
    }
    itemText.current.value = "";
  }

  function showLength(event) {
    if (event.target.value.length > 0) setInitailState(false);
  }

  return (
    <div
      className={theme ? classes.itemClass : classes.darkTheme}
      id="item-dark">
      <main>
        <input type="checkbox" id="checkBox" name="checkBox" disabled />
        <span></span>
        <input
          type="text"
          placeholder="Create a new todo ..."
          ref={itemText}
          onChange={showLength}
        />
      </main>
      <button onClick={addItem} disabled={initalState}>
        {" "}
        Add it{" "}
      </button>
    </div>
  );
}
