import { useEffect, useRef } from "react";
import LayoutDesign from "./LayoutDesign";
import Todo from "./Todo";
import { useSelector, useDispatch } from "react-redux";
import { getItems, sendItems } from "../../store/todoSlice";
let initial = true;
export default function App() {
  const items = useSelector((state) => state.todoReducer.items);
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.todoTheme.theme);

  useEffect(() => {
    dispatch(getItems());
  }, []);

  useEffect(() => {
    if (initial) {
      initial = false;
      return;
    }

    dispatch(sendItems({ items, theme }));
  }, [items,theme]);

  useEffect(() => {
    if (!theme) {
      document.body.style.backgroundColor = "hsl(235, 21%, 11%)";
    } else document.body.style.backgroundColor = "white";
  }, [theme]);

  return (
    <>
      <LayoutDesign />
      <Todo />
    </>
  );
}
