import * as thunks from "./thunks";
import { TODOS_ACTION } from "./actions";
import { FEATURE_STATUS } from "../../constants/features.constants";
import { useEffect, useCallback } from "react";
import { useAppDispatch, useAppSelector } from "../../store";
import { CreateRequestPayload, TodosAction, UpdateByIdRequestPayload } from "./types";

const useStatus = (action:TodosAction)=> {
  const status = useAppSelector((state) => state.todos.statuses[action]);

  const isError = status === FEATURE_STATUS.rejected;
  const isLoading = status === FEATURE_STATUS.pending;
  const isSuccess = status === FEATURE_STATUS.fulfilled;

  return { isLoading, isError, isSuccess };
};

export const useGetAllTodos = () => {
  const dispatch = useAppDispatch();

  const { todos } = useAppSelector((state) => state.todos);

  useEffect(() => {
    dispatch(thunks.getAll());
  }, [dispatch]);

  return { todos, ...useStatus(TODOS_ACTION.getAll) };
};

export const useCreateTodo = () => {
  const dispatch = useAppDispatch();

  const createTodo = useCallback((todo:CreateRequestPayload) => {
    const {title, notes, completed} = todo;
    dispatch(thunks.create({ title, notes, completed }));
  }, []);
  // trimite la thunks cu dispatch obiectul { text: todo } care in thunk e requestPayload
  // dispatch e din redux din store
  // nu primeste raspuns direct, doar daca se populeaza state ul si se afiseaza
  // apoi merg in componenta

  // console.log(createTodo) cum sa vad ce ret createTodo?
  // console.log(useStatus(TODOS_ACTION.create))
  return { createTodo, ...useStatus(TODOS_ACTION.create) };
};



export const useUpdateTodoById = () => {
  const dispatch = useAppDispatch();

  const updateById = useCallback(
    (requestPayload:UpdateByIdRequestPayload) => {
      dispatch(thunks.updateById(requestPayload));
    },
    [dispatch],
  );


  return { updateById, ...useStatus(TODOS_ACTION.updateById) };
};

export const useDeleteTodoById = () => {
  const dispatch = useAppDispatch();

  const deleteById = useCallback(
    (id:string) => {
      dispatch(thunks.deleteById({ id }));
    },
    [dispatch],
  );

  return { deleteById, ...useStatus(TODOS_ACTION.deleteById) };
};

export const useDeleteAllTodos = () => {
  const dispatch = useAppDispatch();

  const deleteAll = useCallback(
    () => {
      dispatch(thunks.deleteAll());
    },
    [dispatch],
  );

  return { deleteAll, ...useStatus(TODOS_ACTION.deleteAll) };
};
