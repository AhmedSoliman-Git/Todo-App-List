import Item from "./Item";
import ItemDisplay from "./ItemsDisplay";
import classes from "./Todo.module.css";
import image from "../images/icon-moon.svg";
import sun from "../images/icon-sun.svg";
import { useDispatch, useSelector } from "react-redux";
import { themeActions } from "../../store/themeSlice";
import { todoSliceActions } from "../../store/todoSlice";
import {
  closestCorners,
  DndContext,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";

export default function Todo() {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.todoTheme.theme);

  const mainItems = useSelector((state) => state.todoReducer.items);

  const changeTheme = () => {
    dispatch(themeActions.changeTheme());
  };

  const getTaskPos = (id) => mainItems.findIndex((item) => item.itemId === id);

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over) return;

    if (active.id === over.id) return;

    const originalPos = getTaskPos(active.id);
    const newPosition = getTaskPos(over.id);

    dispatch(todoSliceActions.changeInRedux({ originalPos, newPosition }));
  };

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(TouchSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  return (
    <section
      className={
        classes.Todo +
        " mx-2 left-0 translate-x-0 sm:w-[550px] sm:left-1/2 sm:-translate-x-1/2 lg:w-[650px]"
      }>
      <div className={classes.Themes}>
        <h1 className={classes.heading}>TODO</h1>
        <img src={theme ? image : sun} alt="Dark theme" onClick={changeTheme} />
      </div>
      <main>
        <Item />
        <DndContext
          sensors={sensors}
          onDragEnd={handleDragEnd}
          collisionDetection={closestCorners}>
          <ItemDisplay itemsSelect={mainItems} />
        </DndContext>
      </main>
    </section>
  );
}
