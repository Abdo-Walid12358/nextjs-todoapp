import "./task.css";
import { FaTrashAlt } from "react-icons/fa";

export function Task({ title, body, onDelete }){
    return(
        <div className="task">
          <div className="left">
            <h2>{title}</h2>
            <p>{body}</p>
          </div>
          <div className="right">
            <button onClick={onDelete}>
              <FaTrashAlt /> Delete
            </button>
          </div>
        </div>
    )
}