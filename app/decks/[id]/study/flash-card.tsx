"use client";

type FlashCardProps = {
  front: string;
  back: string;
  flipped: boolean;
  onFlip: () => void;
};

// A ruled index card that turns over to show the answer. The whole card is a
// button, so it can be tapped, clicked or flipped from the keyboard. Flipping
// is one-way: the parent turns it back only by moving to the next card.
// Shared by both faces: the ruled card, the same size whichever side shows.
const face = "index-card flex min-h-72 flex-col px-6 pb-5 sm:min-h-80 sm:px-10";
const bigText =
  "flex flex-1 items-center justify-center text-center text-3xl leading-tight font-bold sm:text-4xl";

export function FlashCard({ front, back, flipped, onFlip }: FlashCardProps) {
  return (
    <button
      type="button"
      onClick={onFlip}
      aria-label={flipped ? undefined : `${front}. Show answer`}
      // Once turned it does nothing more, so take it out of the Tab order.
      aria-disabled={flipped || undefined}
      tabIndex={flipped ? -1 : undefined}
      className={`flip-scene block w-full rounded-xl text-left ${
        flipped ? "is-flipped cursor-default" : "cursor-pointer"
      }`}
    >
      <span className="flip-inner">
        {/* Front: only the question. Hidden from screen readers once turned. */}
        <span
          aria-hidden={flipped}
          className={`${face} pt-16`}
        >
          <span className={bigText}>{front}</span>
          {/* bg-card knocks the hint out of the ruled lines behind it. */}
          <span className="mt-4 self-center rounded bg-card px-2 text-center text-sm text-muted">
            Tap or click the card to see the answer
          </span>
        </span>

        {/* Back: the question small at the top, the answer large. */}
        <span
          aria-hidden={!flipped}
          className={`flip-back ${face} pt-4`}
        >
          <span className="line-clamp-2 h-10 text-sm text-muted">{front}</span>
          <span className={`${bigText} pt-6 text-accent`}>{back}</span>
        </span>
      </span>
    </button>
  );
}
