import { Severity } from "./severity.types";
import { RootState } from "../store";
import { GetThunkAPI } from "@reduxjs/toolkit";

export type MessagePayload = {
  message: string;
  severity: Severity;
};

export type ThunkConfig = {
  state: RootState;
  rejectValue: ErrorResponsePayload;
};

export type ErrorResponsePayload = MessagePayload;

export type ThunkHandler<Response, Request = void> = (
  requestPayload: Request,
  thunkAPI: GetThunkAPI<ThunkConfig>,
) => Promise<Response>;
