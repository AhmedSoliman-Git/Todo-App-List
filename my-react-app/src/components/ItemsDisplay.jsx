import { useDispatch, useSelector } from "react-redux";
import ItemInList from "./ItemInList";
import classes from "./ItemInList.module.css";
import { useState } from "react";
import { todoSliceActions } from "../../store/todoSlice";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
export default function ItemDisplay() {
  const [filter, setFilter] = useState("all");
  const mainItems = useSelector((state) => state.todoReducer.items);
  const theme = useSelector((state) => state.todoTheme.theme);

  const dispatch = useDispatch();
  
  const itemsToDisplay = mainItems.filter((el) => {
    if (filter === "active") return el.active === false;
    if (filter === "completed") return el.active === true;
    return true; // all
  });

  const clearCompleted = () => {
    dispatch(todoSliceActions.clearCompleted());
  };

  return (
    <main className={classes.items}>
      <SortableContext
        items={itemsToDisplay.map((item) => item.itemId)}
        strategy={verticalListSortingStrategy}>
        {itemsToDisplay.map((item) => (
          <ItemInList
            key={`${item.itemId}-${item.active}`}
            label={item.itemText}
            id={item.itemId}
            active={item.active}
          />
        ))}
      </SortableContext>

      <div className={theme ? classes.itemsDetails : classes.itemsDetailsDark}>
        <p>{mainItems ? mainItems.length : 0} left</p>
        <ul>
          <li
            style={{
              color:
                filter === "all" ? "hsl(220, 98%, 61%)" : "hsl(236, 9%, 61%)",
            }}
            onClick={() => setFilter("all")}>
            All
          </li>
          <li
            style={{
              color:
                filter === "active"
                  ? "hsl(220, 98%, 61%)"
                  : "hsl(236, 9%, 61%)",
            }}
            onClick={() => setFilter("active")}>
            Active
          </li>
          <li
            style={{
              color:
                filter === "completed"
                  ? "hsl(220, 98%, 61%)"
                  : "hsl(236, 9%, 61%)",
            }}
            onClick={() => setFilter("completed")}>
            Completed
          </li>
        </ul>
        <p onClick={clearCompleted}>Clear Completed</p>
      </div>
    </main>
  );
}
