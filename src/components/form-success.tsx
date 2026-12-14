import { useEffect, useRef } from "react";
import { CheckCircle2 } from "lucide-react";

/**
 * Confirmation panel shown in place of a form once it has been sent, so the visitor
 * clearly sees that the request arrived (instead of an emptied form).
 */
export function FormSuccess({ title, text, againLabel, onAgain }: { title: string; text: string; againLabel: string; onAgain: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    ref.current?.focus({ preventScroll: true });
  }, []);
  return (
    <div ref={ref} className="form-success" role="status" aria-live="polite" tabIndex={-1}>
      <CheckCircle2 className="form-success-icon" aria-hidden="true" />
      <p className="form-success-title">{title}</p>
      <p className="form-success-text">{text}</p>
      <button type="button" className="form-success-again" onClick={onAgain}>{againLabel}</button>
    </div>
  );
}
