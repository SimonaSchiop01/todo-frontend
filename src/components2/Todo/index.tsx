import styles from "./styles.module.css";
import { IoMdClose } from "react-icons/io";
import { TodoProps } from "../../features/todos/types";
import { FaCheck } from "react-icons/fa6";


export const Todo = (props: TodoProps) => {
  const { todo, onToggleComplete, onDelete } = props;

  const handleToggle = (e:React.MouseEvent)=>{
    e.stopPropagation()
    onToggleComplete(todo.id, !todo.completed)
  }

  return (
    <div className={styles.task}>
      <div className={styles.leftSide}>
        <div className={styles.circle} onClick={handleToggle}>
{    todo.completed&&    <div className={styles.checked}><FaCheck /></div>
}        </div>
        <div className={styles.text}>{todo.title}</div>
      </div>
      <div className={styles.Icons} onClick={(e) =>{e.stopPropagation(); onDelete(todo.id)}} >
        <IoMdClose />
      </div>
    </div>
  );
};
