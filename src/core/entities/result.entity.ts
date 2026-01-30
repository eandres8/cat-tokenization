export type Ok<T> = {
  readonly type: "ok";
  readonly data: T;
};

export type Fail<E = Error> = {
  readonly type: "error";
  readonly error: E;
};

export type Result<T, E = Error> = Ok<T> | Fail<E>;

export const Result = {
  ok: <T>(data: T): Ok<T> => ({ type: "ok", data }),
  failed: <E = Error>(error: E): Fail<E> => ({ type: "error", error }),
};
