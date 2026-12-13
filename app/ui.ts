// Shared Tailwind class strings, so all three pages share one look.

// Each export is complete on its own: never add a class that overrides one
// already inside it (e.g. a second max-w or min-h), because which one wins
// depends on stylesheet order, not on the order in className.

const pageBase = "mx-auto flex w-full flex-col gap-8 px-4 py-8 sm:py-12";
export const page = `${pageBase} max-w-2xl`;
export const studyPage = `${pageBase} max-w-xl`;

const button =
  "inline-flex items-center justify-center rounded-lg px-5 font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-60";
const normal = "min-h-12 text-base";
const large = "min-h-14 text-lg";
const primary = "bg-accent text-white hover:bg-accent-dark";
const secondary = "border-2 border-ink text-ink hover:bg-ink/5";

export const buttonPrimary = `${button} ${normal} ${primary}`;
export const buttonSecondary = `${button} ${normal} ${secondary}`;
// Only for deleting: outlined, then solid on the "Yes, delete" step.
export const buttonDanger = `${button} ${normal} border-2 border-error text-error hover:bg-error/5`;
export const buttonDangerSolid = `${button} ${normal} bg-error text-white hover:bg-error/90`;
// The study screen's big tap targets.
export const buttonPrimaryLarge = `${button} ${large} ${primary}`;
export const buttonSecondaryLarge = `${button} ${large} ${secondary}`;

export const input =
  "min-h-12 w-full rounded-lg border border-edge bg-card px-3 text-base text-ink placeholder:text-muted aria-invalid:border-2 aria-invalid:border-error";

export const label = "text-sm font-bold";

export const errorText = "text-sm font-bold text-error";

export const backLink =
  "self-start py-1 text-sm font-bold text-accent underline-offset-4 hover:underline";

export const quietText = "text-muted";
