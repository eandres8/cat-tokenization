import { Result } from '@/src/core/entities';

/**
 * @param { Promise } promise
 * @param { Object= } errorExt - Additional Information you can pass to the err object
 * @return { Promise }
 */
export function to<T>(
  promise: Promise<T>,
  errorExt: Record<string, any> = {},
): Promise<Result<T>> {
  return promise
    .then((data) => Result.ok(data))
    .catch((err: Error) => {
      const errMessage: string =
        err?.message || errorExt?.message || 'Something went wrong.';
      return Result.failed(new Error(errMessage));
    });
}
