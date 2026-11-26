"use client";

import { useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { Popover } from "radix-ui";

type InfoHintProps = {
  label: string;
  children: string;
};

const CLOSE_DELAY_MS = 120;

/**
 * Pastille « ? » qui affiche une précision dans une bulle.
 *
 * S'ouvre au survol à la souris, au tap sur écran tactile et au clavier (Entrée, Espace).
 * Le texte est aussi présent dans le HTML (masqué visuellement) : la bulle ne s'insère
 * dans la page qu'à l'ouverture, ce qui le rendrait sinon invisible pour les moteurs de
 * recherche et les lecteurs d'écran.
 */
export function InfoHint({ label, children }: InfoHintProps) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);
  const lastPointerType = useRef("mouse");

  function openNow() {
    window.clearTimeout(closeTimer.current);
    setOpen(true);
  }

  function closeSoon() {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(false), CLOSE_DELAY_MS);
  }

  function handleHoverStart(event: PointerEvent) {
    if (event.pointerType === "mouse") openNow();
  }

  function handleHoverEnd(event: PointerEvent) {
    if (event.pointerType === "mouse") closeSoon();
  }

  // Un clic souris suit toujours un survol qui a déjà ouvert la bulle : sans cette garde,
  // le clic la refermerait aussitôt. Le tap tactile et le clavier (detail === 0) gardent
  // le comportement d'ouverture/fermeture par bascule.
  function handleClick(event: MouseEvent) {
    if (event.detail > 0 && lastPointerType.current === "mouse") {
      event.preventDefault();
      openNow();
    }
  }

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger asChild>
        <button
          type="button"
          aria-label={`Plus d'informations : ${label}`}
          onPointerDown={(event) => {
            lastPointerType.current = event.pointerType;
          }}
          onPointerEnter={handleHoverStart}
          onPointerLeave={handleHoverEnd}
          onClick={handleClick}
          className="relative z-10 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-[#8a968f] text-[12px] leading-none font-bold text-[#4b5b64] outline-none transition-colors hover:border-green hover:bg-green hover:text-white focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none data-[state=open]:border-green data-[state=open]:bg-green data-[state=open]:text-white"
        >
          ?
        </button>
      </Popover.Trigger>
      <span className="sr-only">{children}</span>
      <Popover.Portal>
        <Popover.Content
          side="top"
          sideOffset={8}
          collisionPadding={12}
          aria-hidden="true"
          onOpenAutoFocus={(event) => event.preventDefault()}
          onCloseAutoFocus={(event) => event.preventDefault()}
          onPointerEnter={handleHoverStart}
          onPointerLeave={handleHoverEnd}
          className="z-50 max-w-[260px] rounded-[12px] border border-[#cfd5d0] bg-white px-4 py-3 text-[13px] leading-snug text-[#3c4a54] shadow-lg"
        >
          {children}
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
