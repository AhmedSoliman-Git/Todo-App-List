import classes from "./ItemInList.module.css";
import { todoSliceActions } from "../../store/todoSlice";
import { useDispatch, useSelector } from "react-redux";
import image from "../images/icon-cross.svg";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
export default function ItemInList({ label, id, active }) {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.todoTheme.theme);
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id });

  const style = {
    transition,
    transform: CSS.Transform.toString(transform),
  };

  function check(e) {
    let isChecked = e.target.checked;
    console.log("Checkbox clicked:", id, "Checked:", isChecked);

    if (isChecked) {
      dispatch(todoSliceActions.changeActiveStateToChecked(id));
    } else if (isChecked === false) {
      dispatch(todoSliceActions.changeActiveStateToNone(id));
    }
  }

  function clearItem() {
    dispatch(todoSliceActions.clearItem(id));
    console.log("Clearing:", id); // للتأكد
  }

  return (
    <div
      className={
        theme
          ? classes.itemClass + " flex justify-between items-center"
          : classes.darkTheme + " flex justify-between items-center"
      }
      ref={setNodeRef}
      style={style}>
      <div className="flex items-center justify-between">
        <main>
          <input
            type="checkbox"
            id={id}
            name="checkBox"
            onChange={check}
            checked={active}
            onClick={(e) => e.stopPropagation()}
          />
          <span></span>
        </main>

        <label htmlFor={id}>{label}</label>
      </div>

      <div
        className={theme ? "m-auto cursor-pointer flex items-center transition-all duration-75 justify-center pt-[0.2rem] w-[2rem] h-[2rem] rounded-full bg-stone-200" : "m-auto cursor-pointer flex items-center transition-all duration-75 justify-center pt-[0.2rem] w-[2rem] h-[2rem] rounded-full bg-purple-900 text-white"}
        {...attributes}
        {...listeners}>
        ⠿
      </div>

      <img src={image} alt="clearI-item" onClick={clearItem} />
    </div>
  );
}
