import TaskCard from "../../TaskCard/TaskCard";
import { Link } from "react-router-dom";

export default function Column({ status }) {
  return (
    <div className="column">
      <div className="column-title">
        <h4>{status}</h4>
        {status == "Открыт" && (
          <Link to={"/create-task"}>
            <button className="open-button">
              <strong>+</strong>
            </button>
          </Link>
        )}
      </div>
      <TaskCard
        id={1}
        name={"Демонстрация таски"}
        status={"Открыт"}
        importance={"—"}
      />
    </div>
  );
}
