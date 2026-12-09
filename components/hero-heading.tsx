"use client";

import { useSyncExternalStore } from "react";
import { EncryptedText } from "@/components/ui/encrypted-text";
import { QUESTIONS } from "@/lib/questions";

// TODO: replace with the signed-in user's first name once auth is added.
const PLACEHOLDER_NAME = "Aaryan";

// Chosen once per page load on the client. Stable, so it is a valid snapshot.
const randomIndex =
  typeof window === "undefined"
    ? 0
    : Math.floor(Math.random() * QUESTIONS.length);

const subscribe = () => () => {};

export function HeroHeading({ name = PLACEHOLDER_NAME }: { name?: string }) {
  // null on the server and during hydration, so both renders match;
  // the random question appears right after.
  const index = useSyncExternalStore(
    subscribe,
    () => randomIndex,
    () => null,
  );
  const question = index === null ? null : QUESTIONS[index](name);

  return (
    <h1 className="mb-8 min-h-[1.3em] text-center text-[clamp(26px,3.2vw,36px)] font-medium tracking-[0.03em] text-neutral-900 dark:text-white">
      {question && (
        <EncryptedText
          text={question}
          encryptedClassName="text-neutral-400 dark:text-neutral-500"
          revealedClassName="text-neutral-900 dark:text-white"
          revealDelayMs={100}
        />
      )}
    </h1>
  );
}
