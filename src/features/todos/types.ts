import { TODOS_ACTION } from "./actions";
import type { Todo } from "../../types/todo.types";
import { MessagePayload } from "../../types/features.types";

export type TodosAction = (typeof TODOS_ACTION)[keyof typeof TODOS_ACTION];
// Tipul devine: "getAll" | "create" | "getById" | ...

export type TodosState = {
  todo: Todo | null;
  todos: Todo[];
  statuses: Record<TodosAction, string | null>;
};

// export type GetAllResponsePayload = MessagePayload & Todo[];
export type GetAllResponsePayload = MessagePayload & {
  data: Todo[]
};


export type CreateRequestPayload = {
  title: string;
  notes: string;
  completed: boolean;
};

export type CreateResponsePayload = MessagePayload & {
  data: Todo;
};

export type GetByIdRequestPayload = {
  id: string;
};

export type GetByIdResponsePayload = MessagePayload & {
  data: Todo;
};

export type UpdateByIdRequestPayload = {
  id: string;
  title: string;
  notes: string;
  completed: boolean;
};

export type UpdateByIdResponsePayload = MessagePayload & {
  data: Todo;
};

export type DeleteByIdRequestPayload = {
  id: string;
};

export type DeleteByIdResponsePayload = MessagePayload;

export type DeleteAllResponsePayload = MessagePayload;

// Thunk payloads
export type CreateThunkPayload = CreateResponsePayload;
export type GetAllThunkPayload = GetAllResponsePayload;
export type GetByIdThunkPayload = GetByIdResponsePayload;
export type UpdateByIdThunkPayload = UpdateByIdResponsePayload;
export type DeleteByIdThunkPayload = DeleteByIdResponsePayload & {
  id: string;
};

export type AddProps = {
  addTodo: (todo: CreateRequestPayload) => void;
};

export type TodoProps = {
  todo: Todo;
  onToggleComplete: (id:string, completed:boolean) => void;
  onDelete: (id: string) => void;
};

export type EditTodoProps = {
  todo: Todo;
  onClose: ()=> void;
  onEdit: (id: string, title: string, notes: string, completed:boolean) => void;
};

// export type Status="pending"|"fulfilled"|"rejected"|null

// export type TodoStatuses = {
//   getAll: Status;
//   create: Status;
//   getById: Status;
//   updateById: Status;
//   deleteById: Status;
//   deleteAll: Status;
// };
