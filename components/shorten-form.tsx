"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Magnet from "@/components/Magnet";
import LynkBackground from "@/components/lynk-background";
import ProfileLinks from "@/components/profile-links";
import { shortenUrl } from "@/lib/api";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

function normalizeUrl(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return null;

  const candidate = /^[a-z][a-z\d+.-]*:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  try {
    const parsed = new URL(candidate);
    if (!["http:", "https:"].includes(parsed.protocol)) return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

export default function ShortenForm() {
  const router = useRouter();
  const reducedMotion = usePrefersReducedMotion();
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    const normalizedUrl = normalizeUrl(url);
    if (!normalizedUrl) {
      setError("that doesn't look like a link");
      return;
    }

    setLoading(true);
    try {
      const code = await shortenUrl(normalizedUrl);
      try {
        sessionStorage.setItem(`lynk:original:${code}`, normalizedUrl);
      } catch {
        throw new Error("couldn't save the original link");
      }
      router.push(`/done?code=${encodeURIComponent(code)}`);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "couldn't shorten that link",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative isolate min-h-svh bg-[#0b0b0c] font-sans text-[#ededed]">
      <LynkBackground />
      <ProfileLinks />
      <header className="absolute left-6 top-6 z-10 sm:left-8 sm:top-8">
        <Link
          className="text-sm font-medium lowercase tracking-tight"
          href="/"
          aria-label="lynk home"
        >
          lynk
        </Link>
      </header>

      <main className="relative z-10 grid min-h-svh place-items-center px-5 py-24">
        <form
          className="w-full max-w-[42rem]"
          onSubmit={handleSubmit}
          aria-label="shorten a link"
        >
          <label className="sr-only" htmlFor="long-link">
            paste a long link
          </label>
          <div className="flex w-full flex-col gap-5 sm:flex-row sm:items-end sm:gap-6">
            <input
              id="long-link"
              autoFocus
              autoComplete="url"
              autoCapitalize="none"
              spellCheck={false}
              inputMode="url"
              type="text"
              value={url}
              onChange={(event) => {
                setUrl(event.target.value);
                setError("");
              }}
              placeholder="paste a long link"
              disabled={loading}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "link-error" : undefined}
              className="h-14 min-w-0 flex-1 border-0 border-b border-[#38383a] bg-transparent px-0 text-base text-[#ededed] outline-none placeholder:text-[#77777a] focus:border-[#c8f169] focus-visible:border-[#c8f169] focus-visible:ring-1 focus-visible:ring-[#c8f169] disabled:opacity-60"
            />
            <Magnet
              disabled={reducedMotion}
              magnetStrength={14}
              maxOffset={3}
              padding={20}
              wrapperClassName="w-full sm:w-auto"
              innerClassName="w-full"
            >
              <button
                type="submit"
                disabled={loading}
                aria-busy={loading}
                className="h-12 w-full min-w-28 rounded bg-[#c8f169] px-6 text-sm font-medium lowercase text-[#0b0b0c] disabled:cursor-wait disabled:opacity-70 sm:w-auto"
              >
                {loading ? "shortening…" : "shorten"}
              </button>
            </Magnet>
          </div>
          {error && (
            <p className="mt-3 text-sm text-[#b8b8b8]" id="link-error" role="alert">
              {error}
            </p>
          )}
        </form>
      </main>
    </div>
  );
}
