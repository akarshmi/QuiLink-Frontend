"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Link from "next/link";
import ClickSpark from "@/components/ClickSpark";
import DecryptedText from "@/components/DecryptedText";
import LynkBackground from "@/components/lynk-background";
import ProfileLinks from "@/components/profile-links";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

function subscribeToStorage(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getServerOriginalUrl() {
  return "";
}

export default function DoneResult({ code }: { code: string }) {
  const reducedMotion = usePrefersReducedMotion();
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const shortLink = `go.akarshmi.dev/${code}`;
  const getOriginalUrl = useCallback(() => {
    try {
      return sessionStorage.getItem(`lynk:original:${code}`) ?? "";
    } catch {
      return "";
    }
  }, [code]);
  const originalUrl = useSyncExternalStore(
    subscribeToStorage,
    getOriginalUrl,
    getServerOriginalUrl,
  );

  useEffect(
    () => () => {
      if (copyTimer.current) clearTimeout(copyTimer.current);
    },
    [],
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`https://${shortLink}`);
      setCopied(true);
      setError("");
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 1500);
    } catch {
      setError("couldn't copy the link");
    }
  };

  return (
    <div className="relative isolate min-h-svh bg-[#0b0b0c] font-sans text-[#ededed]">
      <LynkBackground />
      <ProfileLinks />
      <main className="relative z-10 flex min-h-svh flex-col items-center justify-center px-5 py-16 text-center">
        <p
          className="max-w-full break-all font-mono text-[clamp(1rem,4vw,2rem)] leading-snug tracking-tight"
          aria-label={shortLink}
          role="text"
        >
          {reducedMotion ? (
            shortLink
          ) : (
            <DecryptedText
              text={shortLink}
              speed={20}
              maxIterations={30}
              sequential={false}
              animateOn="view"
              loop={false}
              characters="abcdefghijklmnopqrstuvwxyz0123456789./"
              parentClassName="font-mono"
            />
          )}
        </p>
        {originalUrl && (
          <p
            className="mt-4 max-w-[min(90vw,48rem)] overflow-hidden text-ellipsis whitespace-nowrap text-sm text-[#858589]"
            title={originalUrl}
          >
            {originalUrl}
          </p>
        )}
        <div className="mt-9 flex w-full max-w-[18rem] flex-col items-center gap-3">
          <ClickSpark
            className="h-12 w-full"
            sparkColor="#c8f169"
            sparkSize={5}
            sparkRadius={18}
            sparkCount={4}
            sparkWidth={1}
            duration={350}
            disabled={reducedMotion}
          >
            <button
              type="button"
              onClick={handleCopy}
              aria-live="polite"
              className="h-12 w-full rounded bg-[#c8f169] px-6 text-sm font-medium lowercase text-[#0b0b0c]"
            >
              {copied ? "copied" : "copy"}
            </button>
          </ClickSpark>
          <Link
            className="inline-flex min-h-11 items-center justify-center px-4 text-sm lowercase text-[#a2a2a5] underline-offset-4 hover:underline"
            href="/"
          >
            shorten another
          </Link>
          {error && (
            <p className="text-sm text-[#b8b8b8]" role="alert">
              {error}
            </p>
          )}
        </div>
      </main>
    </div>
  );
}
