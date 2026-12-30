import React from "react";

export default function MagneticLink({ href, className, children }) {
  function move(event) {
    if (
      event.pointerType !== "mouse" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left - bounds.width / 2) * 0.04;
    const y = (event.clientY - bounds.top - bounds.height / 2) * 0.04;
    event.currentTarget.style.setProperty("--magnetic-x", `${x}px`);
    event.currentTarget.style.setProperty("--magnetic-y", `${y}px`);
  }

  function reset(event) {
    event.currentTarget.style.removeProperty("--magnetic-x");
    event.currentTarget.style.removeProperty("--magnetic-y");
  }

  return (
    <a
      href={href}
      className={`${className} magnetic-link`}
      target="_blank"
      rel="noopener noreferrer"
      onPointerMove={move}
      onPointerLeave={reset}
      onBlur={reset}
    >
      {children}
    </a>
  );
}
