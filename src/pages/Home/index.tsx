import styles from "./styles.module.css";
import { IoMdSettings } from "react-icons/io";
import { LuTarget } from "react-icons/lu";
import { FaPlus } from "react-icons/fa6";
import { FaArrowUp } from "react-icons/fa";
import { PiClipboardTextBold } from "react-icons/pi";
import { Todo as TodoComponent } from "../../components2/Todo";
import { useState, useRef, useEffect } from "react";
import { EditTaskModal } from "../../components2/EditTaskModal";
import { Todo } from "../../types/todo.types";
import { useCreateTodo, useDeleteTodoById, useGetAllTodos, useUpdateTodoById } from "../../features/todos/hooks";

export const Home = () => {
  const [title, setTitle] = useState<string>("");
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
  const [clickInput, setClickInput] = useState<boolean>(false);
  
  const { todos } = useGetAllTodos();
  const { createTodo } = useCreateTodo();
  const {updateById: updateTodoAction} = useUpdateTodoById()
  const {deleteById: deleteTodoAction} = useDeleteTodoById()

  const inputRef = useRef<HTMLDivElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
  };

  const addTaskTitle = () => {
    if (!title.trim()) {
      return;
    }

    createTodo({ title: title, notes: "", completed: false });

    setTitle("")
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
  if (e.key === "Enter") {
    addTaskTitle();
  }
};

  const updateById = (id:string, title:string, notes:string, completed:boolean)=>{
   updateTodoAction({id, title, notes, completed})
  }

  const toggleComplete = (id:string, completed:boolean)=>{
    const todo= todos.find((todo)=>todo.id===id)
    if (!todo) return

    updateTodoAction(
      {
        id,
        title:todo.title,
        notes:todo.notes,
        completed
      }
    )
  }

  const deleteById=(id:string)=>{
    deleteTodoAction(id)
  }

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        inputRef.current &&
        !inputRef.current.contains(event.target as Node)
      ) {
        setClickInput(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className={styles.homeContainer}>
      <aside className={styles.asideContent}>
        <div className={styles.headerData}>
          <div className={styles.circleIcon}>
            <IoMdSettings />
          </div>
          <div>Simona</div>
        </div>
        <ul>
          <li>
            <div className={styles.icon}>
              <LuTarget />
            </div>
            <div>Astazi</div>
            <div className={styles.badge}>
              <span className={styles.number}>5</span>
            </div>
          </li>
        </ul>
      </aside>
      <div className={styles.mainContent}>
        <section>
          <div className={styles.welcomeMessage}>Buna ziua, Simona.</div>

          <div className={styles.tasksList}>
            {todos.map((todo) => (
              <div key={todo.id} onClick={() => setEditingTodo(todo)}>
                <TodoComponent todo={todo} onToggleComplete={toggleComplete} onDelete={deleteById}/>
              </div>
            ))}
          </div>

          <div className={styles.addTask} ref={inputRef}>
            <div className={styles.leftSide}>
              <div className={styles.iconLeft}>
                {clickInput ? <PiClipboardTextBold /> : <FaPlus />}
              </div>
              <input
                value={title}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                placeholder={
                  clickInput ? "Adauga titlul task-ului" : "Adauga task nou"
                }
                onClick={() => setClickInput(true)}
              ></input>
            </div>
            <div className={styles.iconRight} onClick={addTaskTitle}>
              {clickInput ? <FaArrowUp /> : null}
            </div>
          </div>
        </section>
      </div>

      {editingTodo && (
        <EditTaskModal
          todo={editingTodo}
          onClose={() => setEditingTodo(null)}
          onEdit={updateById}
        />
      )}
    </div>
  );
};
