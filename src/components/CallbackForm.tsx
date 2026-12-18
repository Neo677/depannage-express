"use client";

import { useState, type FormEvent, type MouseEvent } from "react";
import { business, whatsappLink } from "@/data/business";

// Demande de rappel SANS serveur : le message est composé dans le navigateur
// puis ouvert dans WhatsApp (ou dans la messagerie e-mail si une adresse est
// renseignée dans business.ts). Rien n'est stocké ni envoyé par le site.
export function CallbackForm() {
  const [error, setError] = useState("");

  function compose(form: HTMLFormElement) {
    const data = new FormData(form);
    const name = String(data.get("nom") ?? "").trim();
    const phone = String(data.get("telephone") ?? "").trim();
    const place = String(data.get("lieu") ?? "").trim();
    const details = String(data.get("message") ?? "").trim();
    if (!phone) {
      setError("Indiquez un numéro de téléphone pour que nous puissions vous rappeler.");
      return null;
    }
    setError("");
    return [
      "Bonjour, merci de me rappeler.",
      name && `Nom : ${name}`,
      `Téléphone : ${phone}`,
      place && `Lieu : ${place}`,
      details && `Demande : ${details}`,
    ]
      .filter(Boolean)
      .join("\n");
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const text = compose(e.currentTarget);
    if (text) window.location.href = whatsappLink(text);
  }

  function onEmail(e: MouseEvent<HTMLButtonElement>) {
    const form = e.currentTarget.form;
    if (!form || !business.email) return;
    const text = compose(form);
    if (text) {
      window.location.href = `mailto:${business.email}?subject=${encodeURIComponent("Demande de rappel")}&body=${encodeURIComponent(text)}`;
    }
  }

  const field =
    "mt-1 block min-h-12 w-full rounded-md border-2 border-ink/70 bg-white px-3 py-2 text-lg focus-visible:border-ink";

  return (
    <form action={business.whatsapp.url} method="get" onSubmit={onSubmit} noValidate className="grid gap-4">
      <div>
        <label htmlFor="cb-nom" className="font-bold">
          Votre nom
        </label>
        <input id="cb-nom" name="nom" autoComplete="name" className={field} />
      </div>
      <div>
        <label htmlFor="cb-tel" className="font-bold">
          Votre téléphone <span className="font-normal text-muted">(obligatoire)</span>
        </label>
        <input
          id="cb-tel"
          name="telephone"
          type="tel"
          autoComplete="tel"
          required
          aria-describedby={error ? "cb-erreur" : undefined}
          aria-invalid={error ? true : undefined}
          className={field}
        />
      </div>
      <div>
        <label htmlFor="cb-lieu" className="font-bold">
          Où est le véhicule&nbsp;?
        </label>
        <input id="cb-lieu" name="lieu" placeholder="Adresse, ville ou repère" className={field} />
      </div>
      <div>
        <label htmlFor="cb-message" className="font-bold">
          Votre demande
        </label>
        <textarea id="cb-message" name="message" rows={3} placeholder="Panne, remorquage, épave…" className={field} />
      </div>
      {error ? (
        <p id="cb-erreur" role="alert" className="font-bold text-signal-dark">
          {error}
        </p>
      ) : null}
      <div className="grid gap-3 sm:grid-cols-2">
        <button type="submit" className="min-h-14 rounded-md bg-wa px-5 text-lg font-bold text-ink shadow-[0_3px_0_#168a41] hover:bg-[#3ee07b]">
          Envoyer par WhatsApp
        </button>
        {business.email ? (
          <button type="button" onClick={onEmail} className="min-h-14 rounded-md border-2 border-ink px-5 text-lg font-bold hover:bg-ink hover:text-white">
            Envoyer par e-mail
          </button>
        ) : null}
      </div>
      <p className="text-[0.9375rem] text-muted">
        Le message est préparé sur votre téléphone et s&apos;ouvre dans WhatsApp : vous le relisez avant de l&apos;envoyer. Ce site n&apos;enregistre aucune donnée.
      </p>
    </form>
  );
}
