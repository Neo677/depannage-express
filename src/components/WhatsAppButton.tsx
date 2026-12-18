"use client";

import { useState, type MouseEvent } from "react";
import { business, whatsappLink } from "@/data/business";
import { ChatIcon } from "./icons";

type Props = {
  label?: string;
  className?: string;
  size?: "lg" | "md";
  /** Propose d'ajouter la position GPS au message (avec l'accord du navigateur) */
  withLocation?: boolean;
};

// Ouvre une conversation WhatsApp (wa.me), jamais un appel téléphonique.
// Avec withLocation, le navigateur demande l'autorisation de localisation au
// clic ; la position est seulement ajoutée au texte du message WhatsApp,
// rien n'est envoyé ni enregistré par le site. Sans JavaScript, le lien
// ouvre WhatsApp avec le message par défaut.
export function WhatsAppButton({ label = "WhatsApp", className = "", size = "lg", withLocation = true }: Props) {
  const [locating, setLocating] = useState(false);

  function onClick(e: MouseEvent<HTMLAnchorElement>) {
    if (!withLocation || !("geolocation" in navigator)) return;
    e.preventDefault();
    setLocating(true);
    const open = (message: string) => {
      setLocating(false);
      window.location.href = whatsappLink(message);
    };
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const lat = coords.latitude.toFixed(5);
        const lng = coords.longitude.toFixed(5);
        open(
          `${business.whatsapp.defaultMessage} Ma position : https://www.google.com/maps?q=${lat},${lng} (précision ${Math.round(coords.accuracy)} m)`,
        );
      },
      () => open(`${business.whatsapp.defaultMessage} Je suis à : `),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 },
    );
  }

  const sizing = size === "lg" ? "min-h-16 px-6 text-xl" : "min-h-12 px-5 text-lg";
  return (
    <a
      href={whatsappLink()}
      onClick={onClick}
      aria-busy={locating}
      className={`inline-flex items-center justify-center gap-3 rounded-md bg-wa font-bold text-ink shadow-[0_3px_0_#168a41] transition-colors hover:bg-[#3ee07b] active:translate-y-px ${sizing} ${className}`}
    >
      <ChatIcon className={size === "lg" ? "size-6 shrink-0" : "size-5 shrink-0"} />
      <span aria-live="polite">{locating ? "Localisation en cours…" : label}</span>
    </a>
  );
}
