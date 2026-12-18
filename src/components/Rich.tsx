import { Fragment } from "react";

// Affiche un texte en surlignant les champs à compléter :
// « [À COMPLÉTER : …] » et les montants « XX € ».
const TODO = /(\[À COMPLÉTER[^\]]*\]|XX €)/g;

export function Rich({ text }: { text: string }) {
  const parts = text.split(TODO);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <mark key={i} className="todo">
            {part}
          </mark>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
