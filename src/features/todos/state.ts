import { initRecord } from "../../utils/type.utils";
import type { TodosState } from "./types";
import {TODOS_ACTION} from "./actions"

export const initialState: TodosState = {
  todo: null,
  todos: [],
  statuses:  initRecord(Object.values(TODOS_ACTION), null)
};
