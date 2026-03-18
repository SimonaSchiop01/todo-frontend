import axios from "axios";
import type {
  CreateResponsePayload,
  GetByIdRequestPayload,
  GetByIdResponsePayload,
  UpdateByIdRequestPayload,
  UpdateByIdResponsePayload,
  DeleteByIdRequestPayload,
  DeleteByIdResponsePayload,
  DeleteAllResponsePayload,
} from "./types";
import type { GetAllResponsePayload, CreateRequestPayload } from "./types";

export const getAll = async (): Promise<GetAllResponsePayload> => {
  const { data } = await axios.get<GetAllResponsePayload>("/api/todos");
  console.log({ data });
  return data;
};

export const create = async (
  requestPayload: CreateRequestPayload,
): Promise<CreateResponsePayload> => {
  const { data } = await axios.post<CreateResponsePayload>(
    "/api/todos",
    requestPayload,
  );
  console.log({ data });
  console.log(data);
  return data;
};
// primeste requestPayload de la thunks si returneaza data la thunks

export const getById = async (
  requestPayload: GetByIdRequestPayload,
): Promise<GetByIdResponsePayload> => {
  const { id } = requestPayload;
  const { data } = await axios.get<GetByIdResponsePayload>(`/api/todos/${id}`);
  return data;
};

export const updateById = async (
  requestPayload: UpdateByIdRequestPayload,
): Promise<UpdateByIdResponsePayload> => {
  const { id, title, notes, completed } = requestPayload;
  console.log("SERVICE requestPayload:", requestPayload);
  console.log(requestPayload);

  // return axios.put(`/api/todos/${id}`, { newText });
  const responsePayload = await axios.put<UpdateByIdResponsePayload>(
    `/api/todos/${id}`,
    { title, notes, completed },
  );
  console.log(responsePayload);
  console.log("SERVICE responsePayload:", responsePayload);
  console.log("SERVICE responsePayload.data:", responsePayload.data);
  const { data } = responsePayload;
  return data;
};

// mergea si asa:
// export const deleteById = ({ id }) => {
//   return axios.delete(`/api/todos/${id}`);
//   // mergea si asa:
//   // // Acoladele extrag "5" din obiectul { id: 5 }
//   // const { data } = await axios.delete(`/api/todos/${id}`);
//   // return data;
// };

// axios.delete, returneaza si el Promise dar pentru ca nu suntem nevoiti sa punem "await"
// atunci nici functia nu trebuie sa o facem async
// export const deleteById = (requestPayload) => {
//   const { id } = requestPayload;
//   // const responsePayload =
//   return axios.delete(`/api/todos/${id}`);
// };

export const deleteById = async (
  requestPayload: DeleteByIdRequestPayload,
): Promise<DeleteByIdResponsePayload> => {
  const{id} = requestPayload
  const { data } = await axios.delete<DeleteByIdResponsePayload>(`/api/todos/${id}`);
  return data;
};

export const deleteAll = async (): Promise<DeleteAllResponsePayload> => {
  const { data } = await axios.delete<DeleteAllResponsePayload>("/api/todos");
  return data;
};
