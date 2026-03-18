import { SEVERITY } from "../constants/severity.constants";
import { SYSTEM_ERRORS } from "../constants/errors.constants";
import { createAsyncThunk } from "@reduxjs/toolkit";
import type { ThunkConfig, ThunkHandler } from "../types/features.types";
import { isErrorResponsePayload } from "../utils/type.utils";

export const createThunk = <Response, Request = void>(
  typePrefix: string,
  handler: ThunkHandler<Response, Request>,
) => {
  return createAsyncThunk<Response, Request, ThunkConfig>(
    typePrefix,
    async (requestPayload, thunkAPI) => {
      try {
        return await handler(requestPayload, thunkAPI);
      } catch (error: unknown) {
        const errorPayload = isErrorResponsePayload(error)
          ? error
          : {
              message:
                error instanceof Error ? error.message : SYSTEM_ERRORS.Unknown,
              severity: SEVERITY.error,
            };

        return thunkAPI.rejectWithValue(errorPayload);
      }
    },
  );
};
