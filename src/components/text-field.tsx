import { useId, type ComponentProps, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type FieldProps = { label: string; hint?: string; error?: string };

const inputStyle = (error?: string) =>
  cn(
    "min-h-12 w-full rounded-sm border bg-surface px-4 transition-colors duration-150 disabled:border-line disabled:bg-canvas disabled:text-muted",
    error ? "border-error" : "border-control hover:border-ink",
  );

function useField({ hint, error }: FieldProps) {
  const id = useId();
  const messageId = `${id}-message`;
  return {
    messageId,
    attributes: {
      id,
      "aria-invalid": error ? true : undefined,
      "aria-describedby": (error ?? hint) ? messageId : undefined,
    } as const,
  };
}

type FrameProps = FieldProps & {
  id: string;
  messageId: string;
  className?: string;
  children: ReactNode;
};

function FieldFrame({ label, hint, error, id, messageId, className, children }: FrameProps) {
  const message = error ?? hint;
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-small font-medium">
        {label}
      </label>
      {children}
      {message && (
        <p id={messageId} className={cn("mt-2 text-small", error ? "text-error" : "text-muted")}>
          {message}
        </p>
      )}
    </div>
  );
}

export function TextField({
  label,
  hint,
  error,
  className,
  ...props
}: Omit<ComponentProps<"input">, "id"> & FieldProps) {
  const { messageId, attributes } = useField({ label, hint, error });
  return (
    <FieldFrame {...{ label, hint, error, messageId, className }} id={attributes.id}>
      <input {...attributes} className={inputStyle(error)} {...props} />
    </FieldFrame>
  );
}

export function TextAreaField({
  label,
  hint,
  error,
  className,
  ...props
}: Omit<ComponentProps<"textarea">, "id"> & FieldProps) {
  const { messageId, attributes } = useField({ label, hint, error });
  return (
    <FieldFrame {...{ label, hint, error, messageId, className }} id={attributes.id}>
      <textarea {...attributes} rows={4} className={cn(inputStyle(error), "py-3")} {...props} />
    </FieldFrame>
  );
}
