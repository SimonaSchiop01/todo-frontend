import { EditTodoProps } from "../../features/todos/types";
import { Todo } from "../../types/todo.types";
import styles from "./styles.module.css";
import { useState } from "react";
import { IoMdClose } from "react-icons/io";
import { FaCheck } from "react-icons/fa6";

export const EditTaskModal = (props: EditTodoProps) => {
  const { todo, onClose, onEdit } = props;
  const [completed, setCompleted] = useState<boolean>(todo.completed);
  const [clickEffect, setClickEffect] = useState<boolean>(false); //pt css sa apar bordura temporar la completed sau nu

  console.log("Task primit in modal:", todo);

  const [formData, setFormData] = useState<Todo>(todo);

  const handleChangeCompleted = () => {
    setCompleted(!completed);

    setClickEffect(true);
    setTimeout(() => {
      setClickEffect(false);
    }, 300);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const target = e.target as HTMLInputElement;
    const { name, value } = target;
    setFormData({ ...formData, [name]: value, completed });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onEdit(todo.id, formData.title, formData.notes, completed);
    onClose();
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <form onSubmit={handleSubmit}>
          <div className={styles.formContent}>
            <div className={styles.header}>
              <div className={styles.text}>Editeaza task</div>

              <div className={styles.formDataCompleted}>
                <label onClick={handleChangeCompleted}>
                  {completed ? (
                    <div
                      className={`${styles.completed} ${clickEffect ? styles.clickEffect : ""}`}
                    >
                      <div className={styles.circle}>
                        <span className={styles.checkedIcon}>
                          <FaCheck />
                        </span>
                      </div>
                      <span className={styles.completedText}>Indeplinit</span>
                    </div>
                  ) : (
                    <div
                      className={`${styles.uncompletedText} ${clickEffect ? styles.clickEffect : ""}`}
                    >
                      Marcheaza ca indeplinit
                    </div>
                  )}
                </label>

                <div className={styles.closeIcon} onClick={onClose}>
                  <IoMdClose />
                </div>
              </div>
            </div>

            <div className={styles.formData}>
              <label>Titlu</label>
              <input
                name="title"
                value={formData.title}
                onChange={handleChange}
              ></input>
            </div>

            <div className={styles.formData}>
              <label>Notite</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Scrieti notitele aici"
                rows={6}
              ></textarea>
            </div>
          </div>

          <button type="submit" className={styles.saveButton}>
            Salveaza
          </button>
        </form>
      </div>
    </div>
  );
};
