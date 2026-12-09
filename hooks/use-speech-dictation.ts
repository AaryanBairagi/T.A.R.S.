import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

/*
 * The browser's Web Speech API isn't part of TypeScript's built-in DOM types,
 * so we describe only the pieces this hook uses.
 */
type RecognitionAlternative = { transcript: string };
type RecognitionResult = { readonly isFinal: boolean; readonly [index: number]: RecognitionAlternative };
type RecognitionResultEvent = { readonly resultIndex: number; readonly results: ArrayLike<RecognitionResult> };
type RecognitionErrorEvent = { readonly error: string };

interface Recognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: RecognitionResultEvent) => void) | null;
  onerror: ((event: RecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}
type RecognitionConstructor = new () => Recognition;

/** Chrome, Edge and Safari expose it (Chrome/Safari as `webkitSpeechRecognition`). Firefox doesn't. */
function getRecognitionConstructor(): RecognitionConstructor | undefined {
  if (typeof window === "undefined") return undefined;
  const w = window as unknown as {
    SpeechRecognition?: RecognitionConstructor;
    webkitSpeechRecognition?: RecognitionConstructor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition;
}

// Support never changes after load, so there's nothing to subscribe to.
const subscribe = () => () => {};

type Options = {
  /** Called each time the browser settles on a finished phrase. */
  onFinalText: (text: string) => void;
  lang?: string;
};

export function useSpeechDictation({ onFinalText, lang = "en-US" }: Options) {
  // false on the server, real answer in the browser — no hydration mismatch.
  const isSupported = useSyncExternalStore(
    subscribe,
    () => getRecognitionConstructor() !== undefined,
    () => false,
  );

  const [isListening, setIsListening] = useState(false);
  const [interimText, setInterimText] = useState(""); // words still being recognised
  const [error, setError] = useState<string | null>(null);

  const recognitionRef = useRef<Recognition | null>(null);

  // Keep the latest callback without restarting recognition when it changes.
  const onFinalTextRef = useRef(onFinalText);
  useEffect(() => {
    onFinalTextRef.current = onFinalText;
  }, [onFinalText]);

  const start = useCallback(() => {
    const RecognitionCtor = getRecognitionConstructor();
    if (!RecognitionCtor || recognitionRef.current) return;

    const recognition = new RecognitionCtor();
    recognition.lang = lang;
    recognition.continuous = true; // keep listening through short pauses
    recognition.interimResults = true; // stream partial words while you speak

    recognition.onresult = (event) => {
      let finalText = "";
      let interim = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        if (result.isFinal) finalText += result[0].transcript;
        else interim += result[0].transcript;
      }
      if (finalText.trim()) onFinalTextRef.current(finalText.trim());
      setInterimText(interim.trim());
    };

    recognition.onerror = (event) => {
      // "aborted" and "no-speech" are normal (you stopped, or stayed quiet).
      if (event.error !== "aborted" && event.error !== "no-speech") setError(event.error);
    };

    recognition.onend = () => {
      recognitionRef.current = null;
      setIsListening(false);
      setInterimText("");
    };

    recognitionRef.current = recognition;
    setError(null);
    setIsListening(true);
    recognition.start(); // the browser asks for mic permission the first time
  }, [lang]);

  const stop = useCallback(() => {
    recognitionRef.current?.stop();
  }, []);

  const toggle = useCallback(() => {
    if (recognitionRef.current) stop();
    else start();
  }, [start, stop]);

  // Release the mic if the component unmounts mid-dictation.
  useEffect(() => {
    return () => recognitionRef.current?.abort();
  }, []);

  return { isSupported, isListening, interimText, error, start, stop, toggle };
}
