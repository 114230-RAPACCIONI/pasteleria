export interface ChoiceOption {
  value: string;
  label: string;
}

interface ChoiceGroupProps {
  legend: string;
  /** Debe ser único en la página para que los radios no se mezclen entre escenas. */
  name: string;
  options: readonly ChoiceOption[];
  value: string;
  onChange: (value: string) => void;
  hideLegend?: boolean;
  className?: string;
}

/** Selector con radios nativos (teclado y lector de pantalla gratis) estilizados como píldoras. */
export default function ChoiceGroup({
  legend,
  name,
  options,
  value,
  onChange,
  hideLegend = false,
  className = '',
}: ChoiceGroupProps) {
  return (
    <fieldset className={`choice ${className}`.trim()}>
      <legend className={hideLegend ? 'sr-only' : 'choice__legend'}>{legend}</legend>
      <div className="choice__options">
        {options.map((option) => (
          <label key={option.value} className="choice__option">
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={option.value === value}
              onChange={() => onChange(option.value)}
            />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
