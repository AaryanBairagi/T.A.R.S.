"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type ComponentProps,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import Link from "next/link";
import { useAuth } from "@clerk/nextjs";
import { ArrowUp, FileText, Mic, Plus, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSpeechDictation } from "@/hooks/use-speech-dictation";
import { uploadDocument } from "@/lib/upload-document";

const MAX_TEXTAREA_HEIGHT = 200; // px — past this, the text area scrolls instead of growing
const LOGIN_PROMPT_MS = 3000; // how long the "log in first" popup stays up



type ComposerProps = {
  placeholder?: string;
  /** Wire this to your API later. Without it, messages are logged to the console. */
  onSubmit?: (message: string, files: File[]) => void;
};

export function Composer({ placeholder = "Ask anything", onSubmit }: ComposerProps) {
  const [message, setMessage] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { isLoaded, isSignedIn, getToken } = useAuth();
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const loginPromptTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  /**
   * Gate for every action in the composer. Returns true only for a signed-in user;
   * for anyone else it flashes the "log in first" popup. While Clerk is still loading
   * it does nothing, so signed-in users never see the popup by mistake.
   */
  function requireSignIn() {
    if (!isLoaded) return false;
    if (isSignedIn) return true;
    setShowLoginPrompt(true);
    clearTimeout(loginPromptTimer.current);
    loginPromptTimer.current = setTimeout(() => setShowLoginPrompt(false), LOGIN_PROMPT_MS);
    return false;
  }

  useEffect(() => () => clearTimeout(loginPromptTimer.current), []);

  const dictation = useSpeechDictation({
    onFinalText: (text) => setMessage((prev) => joinText(prev, text)),
  });

  // While dictating, show the words being recognised live after what's already typed.
  const shownText = dictation.isListening ? joinText(message, dictation.interimText) : message;
  const canSend = message.trim().length > 0 || files.length > 0;

  // Grow the text area with its content.
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, MAX_TEXTAREA_HEIGHT)}px`;
  }, [shownText]);

  // Signing out mid-dictation turns the mic off.
  const { stop: stopDictation } = dictation;
  useEffect(() => {
    if (isLoaded && !isSignedIn) stopDictation();
  }, [isLoaded, isSignedIn, stopDictation]);

  async function send() {
    if (!canSend || isUploading || !requireSignIn()) return;

    dictation.stop();
    const text = message.trim();

    if (onSubmit || files.length === 0) {
      if (onSubmit) onSubmit(text, files);
      else console.log("send →", { text, files });

      setMessage("");
      setFiles([]);
      setUploadStatus("");
      textareaRef.current?.focus();
      return;
    }

    setIsUploading(true);

    try {
      for (const file of files) {
        setUploadStatus(`Sending ${file.name}…`);
        const token = await getToken();
        const receipt = await uploadDocument(file, token);
        setFiles((current) => current.filter((item) => item !== file));
        setUploadStatus(`API received ${receipt.filename} (${receipt.size_bytes} bytes).`);
      }
    } catch (error) {
      setUploadStatus(error instanceof Error ? error.message : "Upload failed.");
    } finally {
      setIsUploading(false);
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    send();
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    // Enter sends, Shift+Enter makes a new line. isComposing protects IME typing (Hindi, Japanese…).
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      send();
    }
  }

  function handleTextChange(e: ChangeEvent<HTMLTextAreaElement>) {
    if (!requireSignIn()) return; // typing is ignored until the user logs in
    setMessage(e.target.value);
  }

  function handleFilesPicked(e: ChangeEvent<HTMLInputElement>) {
    if (!requireSignIn()) return;
    const picked = Array.from(e.target.files ?? []);
    setFiles((prev) => [...prev, ...picked]);
    e.target.value = ""; // lets you pick the same file again
  }

  function removeFile(index: number) {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  }

  const status =
    dictation.error === "not-allowed"
      ? "Microphone access is blocked — allow it in your browser's site settings."
      : dictation.error
        ? `Dictation stopped (${dictation.error}).`
        : dictation.isListening
          ? "Listening… click the mic again to stop."
          : "Enter to send · Shift + Enter for a new line";

  return (
    <form onSubmit={handleSubmit} className="relative w-full max-w-3xl">
      {/* "Log in first" popup — floats above the composer for a few seconds */}
      {showLoginPrompt && (
        <div
          role="alert"
          className="absolute bottom-full left-1/2 mb-3 flex -translate-x-1/2 animate-in items-center gap-3 
          rounded-xl border dark:border-black/10 dark:bg-white py-2 pr-1.5 pl-4 text-sm whitespace-nowrap dark:text-neutral-700 shadow-lg fade-in slide-in-from-bottom-1 border-white/10 bg-neutral-900 text-neutral-200"
        >
          Please log in first to use T.A.R.S.
          {/* <Link
            href="/login"
            className="rounded-full bg-neutral-900 px-3 py-1 text-xs font-medium text-white transition-colors hover:bg-neutral-700 dark:bg-white dark:text-black dark:hover:bg-neutral-200"
          >
            Log in
          </Link> */}
        </div>
      )}

      <div className="rounded-[28px] border border-black/10 bg-white/80 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.25)] backdrop-blur-xl transition-colors focus-within:border-black/20 dark:border-white/10 dark:bg-neutral-950/75 dark:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)] dark:focus-within:border-white/20">
        {/* Attached files */}
        {files.length > 0 && (
          <ul className="flex flex-wrap gap-2 px-3 pt-3">
            {files.map((file, i) => (
              <li
                key={`${file.name}-${i}`}
                className="flex max-w-[220px] items-center gap-2 rounded-xl border border-black/10 bg-black/5 py-1.5 pr-1.5 pl-2.5 text-xs text-neutral-700 dark:border-white/10 dark:bg-white/5 dark:text-neutral-300"
              >
                <FileText className="size-3.5 shrink-0 text-neutral-500" />
                <span className="truncate">{file.name}</span>
                <button
                  type="button"
                  onClick={() => removeFile(i)}
                  aria-label={`Remove ${file.name}`}
                  className="rounded-md p-0.5 text-neutral-500 transition-colors hover:bg-black/10 hover:text-neutral-900 dark:hover:bg-white/10 dark:hover:text-white"
                >
                  <X className="size-3.5" />
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className="flex items-end gap-1.5 p-2.5">
          {/* Left — plus (attach files) */}
          <IconButton label="Add files" onClick={() => requireSignIn() && fileInputRef.current?.click()}>
            <Plus className="size-5 " />
          </IconButton>
          <input ref={fileInputRef} type="file" multiple hidden onChange={handleFilesPicked} />

          {/* Text area */}
          <textarea
            ref={textareaRef}
            rows={1}
            value={shownText}
            readOnly={dictation.isListening}
            onChange={handleTextChange}
            onKeyDown={handleKeyDown}
            placeholder={dictation.isListening ? "Listening…" : placeholder}
            aria-label="Message"
            style={{ maxHeight: MAX_TEXTAREA_HEIGHT }}
            className="min-w-0 flex-1 resize-none bg-transparent px-1 py-1.5 text-base leading-6 text-neutral-900 outline-none placeholder:text-neutral-400 dark:text-neutral-100 dark:placeholder:text-neutral-500"
          />

          {/* Right — voice dictation */}
          <IconButton
            label={
              !dictation.isSupported
                ? "Voice dictation isn't supported in this browser"
                : dictation.isListening
                  ? "Stop dictation"
                  : "Start dictation"
            }
            onClick={() => requireSignIn() && dictation.toggle()}
            disabled={!dictation.isSupported}
            active={dictation.isListening}
          >
            {dictation.isListening && (
              <span className="absolute inset-0 animate-ping rounded-full bg-black/20 dark:bg-white/25" aria-hidden />
            )}
            <Mic className="relative size-5" />
          </IconButton>

          {/* Right — send (vertical arrow) */}
          <button
            type="submit"
            disabled={!canSend || isUploading}
            aria-label="Send message"
            className="flex size-9 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-white transition-colors hover:bg-neutral-700 disabled:cursor-not-allowed disabled:bg-black/10 disabled:text-black/30 dark:bg-white dark:text-black dark:hover:bg-neutral-200 dark:disabled:bg-white/10 dark:disabled:text-white/30"
          >
            <ArrowUp className="size-5" strokeWidth={2.25} />
          </button>
        </div>
      </div>

      <p aria-live="polite" className="mt-3 text-center text-xs text-neutral-500">
        {uploadStatus || status}
      </p>
    </form>
  );
}

/** Round, borderless icon button used for plus and mic. */
function IconButton({
  label,
  active,
  className,
  ...props
}: ComponentProps<"button"> & { label: string; active?: boolean }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      aria-pressed={active}
      className={cn(
        "relative flex size-9 shrink-0 items-center justify-center rounded-full text-neutral-500 transition-colors dark:text-neutral-400",
        "hover:bg-black/5 hover:text-neutral-900 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent",
        "dark:hover:bg-white/10 dark:hover:text-white",
        active &&
          "bg-neutral-900 text-white hover:bg-neutral-700 hover:text-white dark:bg-white dark:text-black dark:hover:bg-neutral-200 dark:hover:text-black",
        className,
      )}
      {...props}
    />
  );
}

/** Joins two pieces of text with exactly one space between them. */
function joinText(a: string, b: string) {
  if (!b) return a;
  if (!a) return b;
  return /\s$/.test(a) ? a + b : `${a} ${b}`;
}
