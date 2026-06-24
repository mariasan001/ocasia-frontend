export type UUID = string;

export type ApiSuccessResponse<TData> = {
  data: TData;
  message: string;
  success: boolean;
};

export type ValidationIssue = {
  loc: Array<string | number>;
  msg: string;
  type: string;
};

export type ValidationErrorResponse = {
  detail: ValidationIssue[];
};
