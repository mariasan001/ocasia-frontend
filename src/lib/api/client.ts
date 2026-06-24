import { ApiError, getApiErrorMessage, type ApiErrorPayload } from "@/lib/api/errors";

type Primitive = string | number | boolean;

export type QueryValue = Primitive | null | undefined;

export type ApiClientOptions<TBody> = {
  body?: TBody;
  headers?: HeadersInit;
  method?: "DELETE" | "GET" | "POST" | "PUT";
  query?: Record<string, QueryValue>;
  signal?: AbortSignal;
  token?: string | null;
};

const DEFAULT_API_URL = "http://127.0.0.1:8000";

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.trim() || DEFAULT_API_URL;

function buildUrl(
  endpoint: string,
  query?: Record<string, QueryValue>,
) {
  const url = new URL(endpoint, API_BASE_URL);

  if (!query) {
    return url.toString();
  }

  for (const [key, value] of Object.entries(query)) {
    if (value === null || value === undefined || value === "") {
      continue;
    }

    url.searchParams.set(key, String(value));
  }

  return url.toString();
}

export async function apiClient<TResponse, TBody = undefined>(
  endpoint: string,
  options: ApiClientOptions<TBody> = {},
) {
  const { body, headers, method = "GET", query, signal, token } = options;

  const response = await fetch(buildUrl(endpoint, query), {
    method,
    signal,
    headers: {
      Accept: "application/json",
      ...(body ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });

  const isJson = response.headers
    .get("content-type")
    ?.includes("application/json");

  const payload = isJson
    ? ((await response.json()) as TResponse | ApiErrorPayload)
    : undefined;

  if (!response.ok) {
    throw new ApiError(
      getApiErrorMessage(payload as ApiErrorPayload | undefined),
      response.status,
      payload as ApiErrorPayload | undefined,
    );
  }

  return payload as TResponse;
}
