type QuantityControlProps = {
  value: number;
  max: number;
  labels: { group: string; less: string; more: string };
  onChange: (value: number) => void;
};

const buttonStyle =
  "size-11 rounded-full text-title-3 leading-none transition-colors duration-300 hover:bg-line hover:text-gold-bright disabled:cursor-not-allowed disabled:bg-transparent disabled:text-control";

export function QuantityControl({ value, max, labels, onChange }: QuantityControlProps) {
  return (
    <div
      role="group"
      aria-label={labels.group}
      className="inline-flex items-center rounded-full border border-control bg-surface p-0.5"
    >
      <button
        type="button"
        aria-label={labels.less}
        disabled={value <= 1}
        onClick={() => onChange(value - 1)}
        className={buttonStyle}
      >
        −
      </button>
      <span aria-live="polite" className="min-w-8 text-center tabular-nums">
        {value}
      </span>
      <button
        type="button"
        aria-label={labels.more}
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
        className={buttonStyle}
      >
        +
      </button>
    </div>
  );
}
