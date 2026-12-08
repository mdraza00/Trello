import { ErrorSvg } from "./ErrorSvg";

export interface IInputError {
  errorStr: string;
}

export function InputError({ errorStr }: IInputError) {
  return (
    <div className="text-[#AE2E24] flex items-center gap-1">
      <div className="w-5">
        <ErrorSvg />
      </div>
      <p className="text-xs">{errorStr}</p>
    </div>
  );
}
