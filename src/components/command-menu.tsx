"use client";

import { Command } from "cmdk";
import { useEffect, useRef, useState } from "react";
import type { ContactLink } from "@/lib/resume";

export function CommandMenu({ links }: { links: ContactLink[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey))
        return;
      event.preventDefault();
      const dialog = dialogRef.current;
      if (dialog?.open) dialog.close();
      else dialog?.showModal();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const run = (action: () => void) => () => {
    dialogRef.current?.close();
    action();
  };

  return (
    <div className="screen-only">
      <button
        type="button"
        className="menu-button"
        onClick={() => dialogRef.current?.showModal()}
      >
        Menu <kbd>⌘K</kbd>
      </button>

      <dialog
        ref={dialogRef}
        className="menu"
        aria-label="Command menu"
        onClose={() => setSearch("")}
        onClick={(event) => {
          // The dialog has no padding, so only the backdrop targets it directly.
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <Command label="Command menu">
          <Command.Input
            placeholder="Type a command or search…"
            value={search}
            onValueChange={setSearch}
            autoFocus
          />
          <Command.List>
            <Command.Empty>No results found.</Command.Empty>
            <Command.Item onSelect={run(() => window.print())}>
              Print or save as PDF
            </Command.Item>
            {links.map(({ label, text, href }) => (
              <Command.Item
                key={href}
                value={`${label} ${text}`}
                onSelect={run(() => {
                  if (href.startsWith("http"))
                    window.open(href, "_blank", "noopener");
                  else window.location.href = href;
                })}
              >
                {label}
                {text !== label && <span>{text}</span>}
              </Command.Item>
            ))}
          </Command.List>
        </Command>
      </dialog>
    </div>
  );
}
