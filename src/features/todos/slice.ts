import * as thunks from "./thunks";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { TODOS_ACTION } from "./actions";
import { FEATURE_STATUS } from "../../constants/features.constants";
import { initialState } from "./state";
import type {
  CreateThunkPayload,
  DeleteByIdThunkPayload,
  GetAllThunkPayload,
  GetByIdThunkPayload,
  TodosAction,
  TodosState,
  UpdateByIdThunkPayload,
} from "./types";
import type { Todo } from "../../types/todo.types";

const stateUpdates = {
  [TODOS_ACTION.getAll]: (state: TodosState, payload: GetAllThunkPayload) => {
    state.todos = payload.data;
  },
  [TODOS_ACTION.create]: (state: TodosState, payload: CreateThunkPayload) => {
    state.todos.push(payload.data);
  },
  [TODOS_ACTION.getById]: (state: TodosState, payload: GetByIdThunkPayload) => {
    const existingTodoIndex = state.todos.findIndex(
      (todo) => todo.id === payload.data.id,
    );
    if (existingTodoIndex !== -1) {
      state.todos[existingTodoIndex] = payload.data;
    } else {
      state.todos.push(payload.data);
    }
    state.todo = payload.data;
  },
  [TODOS_ACTION.updateById]: (
    state: TodosState,
    payload: UpdateByIdThunkPayload,
  ) => {
    const index = state.todos.findIndex((todo) => todo.id === payload.data.id);
    if (index !== -1) {
      // GRESIT pt ca pierd id, createdAt, updatedAt si inlocuiesti doar title si description
      // state.todos[index].title = payload.todo.title;
      // state.todos[index].description = payload.todo.description;
      state.todos[index] = payload.data;
      console.log("state.todos DUPĂ:", state.todos);
    } else {
      console.log("NU S-A GĂSIT INDEX!");
    }

    if (state.todo && state.todo.id === payload.data.id) {
      state.todo = payload.data;
    }
  },
  [TODOS_ACTION.deleteById]: (state: TodosState, payload: DeleteByIdThunkPayload) => {
    state.todos = state.todos.filter((todo) => todo.id !== payload.id);
    if (state.todo && state.todo.id === payload.id) {
      state.todo = null;
    }
  },
  [TODOS_ACTION.deleteAll]: (state: TodosState) => {
    state.todos = [];
    state.todo = null;
  },
};

const createStatusHandlers = (functionality:TodosAction) => ({
  // cand serviciul apeleaza backend, pana vine raspunsul inapoi de la backend, noi suntem
  // pe pending
  pending: (state: TodosState) => {
    state.statuses[functionality] = FEATURE_STATUS.pending;
  },
  // cand vine raspunsul inapoi de la backend cu succes suntem aici, pe fulfilled
  fulfilled: (state: TodosState, { payload }:PayloadAction<any>) => {
    state.statuses[functionality] = FEATURE_STATUS.fulfilled;

    const stateUpdate = stateUpdates[functionality];

    if (stateUpdate) {
      stateUpdate(state, payload);
    }
  },
  // cand vine raspunsul inapoi de la backend cu eroare suntem aici, pe rejected
  rejected: (state: TodosState) => {
    state.statuses[functionality] = FEATURE_STATUS.rejected;
  },
});

export const todosSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    resetTodos: (state, { payload }:PayloadAction<TodosAction>) => {
      state.statuses[payload] = null;
    },
  },
  extraReducers: (builder) => {
    Object.values(TODOS_ACTION).forEach((functionality) => {
      const handlers = createStatusHandlers(functionality);

      const thunk = thunks[functionality];

      if (thunk) {
        builder
          .addCase(thunk.pending, handlers.pending)
          .addCase(thunk.fulfilled, handlers.fulfilled)
          .addCase(thunk.rejected, handlers.rejected);
      }
    });
  },
});

export const { resetTodos } = todosSlice.actions;
export default todosSlice.reducer;
