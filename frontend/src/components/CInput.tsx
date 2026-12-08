import { Input, type IInput } from "./Input";
import { InputError, type IInputError } from "./InputError";
import { InputLabel, type IInputLabel } from "./InputLabel";

export interface ICInput extends IInput, IInputError, IInputLabel {
  IconElement?: React.JSX.Element;
}

export function CInput({
  onChange,
  isError,
  value,
  placeholder,
  type,
  errorStr,
  label,
  isRequired,
  IconElement,
}: ICInput) {
  return (
    <div className="flex flex-col w-79.5 gap-1">
      <InputLabel label={label} isRequired={isRequired} />
      <div className="relative w-full">
        <Input
          onChange={onChange}
          isError={isError}
          value={value}
          placeholder={placeholder}
          type={type}
        />
        {IconElement && IconElement}
      </div>
      {isError && <InputError errorStr={errorStr} />}
    </div>
  );
}
