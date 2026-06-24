export type ApiFieldError = {
  loc: Array<string | number>;
  msg: string;
  type: string;
};

export type ApiErrorPayload = {
  detail?: ApiFieldError[] | string;
  message?: string;
  success?: boolean;
};

export class ApiError extends Error {
  status: number;
  payload?: ApiErrorPayload;

  constructor(message: string, status: number, payload?: ApiErrorPayload) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.payload = payload;
  }
}

export function getApiErrorMessage(payload?: ApiErrorPayload) {
  if (!payload) {
    return "Ocurrio un error inesperado al comunicar con Ocasia.";
  }

  if (typeof payload.detail === "string") {
    return payload.detail;
  }

  if (Array.isArray(payload.detail) && payload.detail.length > 0) {
    return payload.detail.map((issue) => issue.msg).join(". ");
  }

  if (payload.message) {
    return payload.message;
  }

  return "Ocurrio un error inesperado al comunicar con Ocasia.";
}
