import { useEffect, useState } from "react";

export function CustomCursor() {
  const [state, setState] = useState({ x: -40, y: -40, active: false, visible: false });
  useEffect(() => {
    const move = (event: MouseEvent) => setState((s) => ({ ...s, x: event.clientX, y: event.clientY, visible: true }));
    const over = (event: MouseEvent) => setState((s) => ({ ...s, active: Boolean((event.target as Element).closest("a,button,[data-interactive]")) }));
    const leave = () => setState((s) => ({ ...s, visible: false }));
    window.addEventListener("mousemove", move); document.addEventListener("mouseover", over); document.addEventListener("mouseleave", leave);
    return () => { window.removeEventListener("mousemove", move); document.removeEventListener("mouseover", over); document.removeEventListener("mouseleave", leave); };
  }, []);
  return <div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[100] hidden rounded-full bg-primary mix-blend-multiply transition-[width,height,opacity] duration-200 lg:block" style={{ width: state.active ? 42 : 10, height: state.active ? 42 : 10, opacity: state.visible ? (state.active ? .28 : .9) : 0, transform: `translate3d(${state.x - (state.active ? 21 : 5)}px,${state.y - (state.active ? 21 : 5)}px,0)` }} />;
}