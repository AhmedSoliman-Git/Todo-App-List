import image from "../images/bg-desktop-light.jpg";
import classes from "./LayoutDesign.module.css";
import bg from "../images/bg-desktop-dark.jpg";
import { useSelector } from "react-redux";
export default function LayoutDesign() {
  const theme = useSelector((state) => state.todoTheme.theme);
  return (
    <main>
      <div>
        <img
          src={theme ? image : bg}
          className={classes.img}
          alt="header-banner"
        />
      </div>
    </main>
  );
}
