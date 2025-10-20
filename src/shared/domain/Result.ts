export class Result<T> {
  public isSuccess: boolean;
  public isFailure: boolean;
  public error?: string;
  private _value?: T;

  private constructor(isSuccess: boolean, error?: string, value?: T) {
    this.isSuccess = isSuccess;
    this.isFailure = !isSuccess;
    this.error = error;
    this._value = value;
  }

  public getValue(): T {
    if (!this.isSuccess) {
      throw new Error('Cannot get value from a failed result');
    }
    return this._value!;
  }

  public static success<U>(value: U): Result<U> {
    return new Result<U>(true, undefined, value);
  }

  public static failure<U>(error: string): Result<U> {
    return new Result<U>(false, error);
  }
}
