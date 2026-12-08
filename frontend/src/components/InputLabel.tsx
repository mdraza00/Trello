export interface IInputLabel {
  label: string;
  isRequired: boolean;
}

export function InputLabel({ label, isRequired }: IInputLabel) {
  return (
    <label className="text-xs font-semibold text-[#505258]">
      {label} {isRequired && <span className="text-[#AE2E24]">*</span>}
    </label>
  );
}
