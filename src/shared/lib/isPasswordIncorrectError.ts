import axios from "axios";
import { type ApiFieldError } from "@/shared/types/api-error-types";

export const isPasswordIncorrectError = (error: unknown) => {
  return (
    axios.isAxiosError<ApiFieldError>(error) && error.response?.data.status === "INVALID_PASSWORD"
  );
};
