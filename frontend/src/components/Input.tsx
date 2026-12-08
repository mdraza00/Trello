export interface IInput {
  isError: boolean;
  type: React.HTMLInputTypeAttribute | undefined;
  placeholder: string;
  value: string | number | readonly string[] | undefined;
  onChange: (e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>) => void;
}
export function Input({ onChange, isError, value, placeholder, type }: IInput) {
  return (
    <input
      type={type}
      className={`border text-sm h-10 w-full px-2 py-1.5 ring ${isError ? " border-[#AE2E24] ring-[#AE2E24]" : "border-[#292a2e] ring-transparent"} focus:ring-transparent  focus:outline-[#1868DB] rounded-[3px] hover:bg-[#f8f8f8] transition-colors ease-in-out placeholder:text-slate-500`}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
    />
  );
}
