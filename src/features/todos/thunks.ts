import * as todosService from "./service";
import { createThunk } from "../thunks";
import type {CreateRequestPayload, DeleteByIdRequestPayload, GetByIdRequestPayload, UpdateByIdRequestPayload} from "./types";


export const getAll = createThunk("todos/getAll", async () => {
  return todosService.getAll();
});

export const create = createThunk("todos/create", async (requestPayload:CreateRequestPayload) => {
  return todosService.create(requestPayload);
});
// intai trimite la service requestPayload si apoi primeste de la service data, requestPayload
// thunkul il primeste de la hooks

export const getById = createThunk("todos/getById", async (requestPayload:GetByIdRequestPayload) => {
  return todosService.getById(requestPayload);
});


// export const updateById = createThunk(
//   "todos/updateById",
//   async (requestPayload) => {
//         console.log("THUNK requestPayload:", requestPayload);

//     const data = await todosService.updateById(requestPayload);
//     // Extragi doar TODO-ul din response.data
//     const todo = response.data;
//     return { todo: { ...todo, ...requestPayload } };
//     // return todosService.updateById(requestPayload);
//   },
// );


export const updateById = createThunk(
  "todos/updateById",
  async (requestPayload:UpdateByIdRequestPayload) => {
    console.log("THUNK requestPayload:", requestPayload);
    
    const response = await todosService.updateById(requestPayload);
    console.log("THUNK response de la service:", response);
    
    const todo = response.data;
    console.log("THUNK todo extras:", todo);
    
    const result = { data: { ...todo, ...requestPayload } };
    console.log("THUNK returnează:", result);
    
    return result;
  }
);

export const deleteById = createThunk(
  "todos/deleteById",
  async (requestPayload:DeleteByIdRequestPayload) => {
    const responsePayload = await todosService.deleteById(requestPayload);
    console.log(`request payload: ${JSON.stringify(requestPayload)}`);
    console.log(`response payload: ${JSON.stringify(responsePayload)}`);
    console.log(
      `request si response impreuna: ${JSON.stringify({ ...requestPayload, ...responsePayload })}`,
    );
    return { ...requestPayload, ...responsePayload };
  },
);

export const deleteAll = createThunk("todos/deleteAll", async () => {
  return todosService.deleteAll();
});
