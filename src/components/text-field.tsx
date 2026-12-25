import { useId, type ComponentProps, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { fieldStyle, floatingLabelStyle } from "./field-style";

type FieldProps = { label: string; hint?: string; error?: string };

function useField({ hint, error }: FieldProps) {
  const id = useId();
  const messageId = `${id}-message`;
  return {
    messageId,
    attributes: {
      id,
      "aria-invalid": error ? true : undefined,
      "aria-describedby": (error ?? hint) ? messageId : undefined,
      placeholder: " ", // tells the styles that the box is empty
    } as const,
  };
}

type FrameProps = FieldProps & {
  id: string;
  messageId: string;
  className?: string;
  children: ReactNode;
};

/** The label comes after the input, because its position depends on the input. */
function FieldFrame({ label, hint, error, id, messageId, className, children }: FrameProps) {
  const message = error ?? hint;
  return (
    <div className={className}>
      <div className="relative">
        {children}
        <label htmlFor={id} className={floatingLabelStyle}>
          {label}
        </label>
      </div>
      {message && (
        <p
          id={messageId}
          className={cn("mt-2 px-5 text-small", error ? "text-error" : "text-muted")}
        >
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
}: Omit<ComponentProps<"input">, "id" | "placeholder"> & FieldProps) {
  const { messageId, attributes } = useField({ label, hint, error });
  return (
    <FieldFrame {...{ label, hint, error, messageId, className }} id={attributes.id}>
      <input {...attributes} className={fieldStyle(error)} {...props} />
    </FieldFrame>
  );
}

export function TextAreaField({
  label,
  hint,
  error,
  className,
  ...props
}: Omit<ComponentProps<"textarea">, "id" | "placeholder"> & FieldProps) {
  const { messageId, attributes } = useField({ label, hint, error });
  return (
    <FieldFrame {...{ label, hint, error, messageId, className }} id={attributes.id}>
      <textarea
        {...attributes}
        rows={4}
        className={cn(fieldStyle(error), "field-sizing-content min-h-40 resize-none")}
        {...props}
      />
    </FieldFrame>
  );
}
