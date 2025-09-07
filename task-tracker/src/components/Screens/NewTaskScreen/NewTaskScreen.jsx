import "./NewTaskScreen.css";
import { Link } from "react-router-dom";

export default function NewTaskScreen() {
  return (
    <div>
      <h2>Создание задачи</h2>
      <form className="create-task">
        <label>
          <strong>Название задачи*</strong>
        </label>
        <input type="text" placeholder="Покормить рыбу..."></input>
        <label>
          <strong>Описание</strong>
        </label>
        <textarea
          className="description"
          type="text"
          placeholder="В рацион рыбы должен входить..."
        ></textarea>
        <label>
          <strong>Тип задачи*</strong>
        </label>
        <select>
          <option>Низкий</option>
          <option>Средний</option>
          <option>Критичный</option>
        </select>
        <div className="buttons">
          <Link to={"/"}>
            <button className="create-button">
              <strong>Создать задачу</strong>
            </button>
          </Link>
          <Link to={"/"}>
            <button className="cancel-button">
              <strong>Отмена</strong>
            </button>
          </Link>
        </div>
      </form>
    </div>
  );
}
