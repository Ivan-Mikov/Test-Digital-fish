import "./TaskScreen.css";
import Column from "./Column";
import { Link } from "react-router-dom";

export default function TaskScreen() {
  return (
    <div>
      <div className="container">
        <h2>Задачи разработки</h2>
        <Link to={"/create-task"}>
          <button className="new-task">
            <strong>Новая задача +</strong>
          </button>
        </Link>
      </div>
      <div className="columns">
        <Column status={"Открыт"} />
        <Column status={"В работе"} />
        <Column status={"Закрыто"} />
      </div>
    </div>
  );
}
