"use client";
import React, { useState } from "react";

const Shortener: React.FC = () => {
    const [url, setUrl] = useState("");
    const [shortCode, setShortCode] = useState("");
    const [shortUrl, setShortUrl] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [copied, setCopied] = useState(false);
    const [createdAt, setCreatedAt] = useState<string | null>(null);
    const [originalUrl, setOriginalUrl] = useState("");

    const REDIRECT_BASE = "https://quilink.onrender.com";
    const API_URL = "https://quilink.onrender.com/api/shortener";

    const shortenUrl = async (longUrl: string) => {
        const res = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ longUrl }),
        });
        if (!res.ok) {
            const errText = await res.text();
            throw new Error(errText || `Server error (${res.status})`);
        }
        return await res.json();
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        const trimmed = url.trim();
        if (!trimmed) {
            setError("Please enter a URL.");
            return;
        }
        try {
            new URL(trimmed);
        } catch {
            setError("Please enter a valid URL (include http:// or https://).");
            return;
        }

        setLoading(true);
        try {
            const result = await shortenUrl(trimmed);
            setShortCode(result.shortCode);
            setShortUrl(`${REDIRECT_BASE}/v1/${result.shortCode}`);
            setOriginalUrl(result.longUrl || trimmed);
            if (result.createdAt) setCreatedAt(result.createdAt);
        } catch (err: any) {
            setError(err.message || "Something went wrong.");
        } finally {
            setLoading(false);
        }
    };

    const handleReset = () => {
        setUrl("");
        setShortCode("");
        setShortUrl("");
        setOriginalUrl("");
        setError("");
        setCopied(false);
        setCreatedAt(null);
    };

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(shortUrl);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            alert("Could not copy");
        }
    };

    const formatDate = (dateStr: string) => {
        try {
            return new Date(dateStr).toLocaleString();
        } catch {
            return dateStr;
        }
    };

    // ── Form View ──────────────────────────────────────────
    if (!shortCode) {
        return (
            <div className="min-h-screen bg-[#FFFDF5] font-['Space_Grotesk',sans-serif] flex items-center justify-center p-4 sm:p-6">
                <div className="w-full max-w-2xl border-4 border-black bg-white p-5 sm:p-8 shadow-[6px_6px_0px_0px_#000] sm:shadow-[8px_8px_0px_0px_#000]">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tighter leading-none text-black">
                        <span className="bg-[#FF6B6B] px-2 inline-block">Shorten</span>{" "}
                        <span className="bg-[#FFD93D] px-2 inline-block">URL</span>
                    </h1>
                    <p className="mt-3 text-base sm:text-xl font-bold uppercase tracking-wide text-black">
                        Paste your long link – get a short one
                    </p>

                    <form onSubmit={handleSubmit} className="mt-6 sm:mt-8 space-y-4 sm:space-y-6">
                        <div>
                            <input
                                type="url"
                                placeholder="https://example.com/..."
                                value={url}
                                onChange={(e) => {
                                    setUrl(e.target.value);
                                    setError("");
                                }}
                                className={`h-12 sm:h-14 w-full border-4 border-black bg-white px-3 sm:px-4 text-base sm:text-xl font-bold text-black placeholder:text-black/50 placeholder:normal-case focus:bg-[#FFD93D] focus:outline-none ${
                                    error ? "border-[#FF6B6B]" : "border-black"
                                }`}
                                disabled={loading}
                                required
                            />
                            {error && (
                                <p className="mt-2 text-sm sm:text-base font-bold uppercase text-[#FF6B6B] break-words">
                                    {error}
                                </p>
                            )}
                        </div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="h-12 sm:h-14 w-full border-4 border-black bg-[#FF6B6B] font-bold uppercase tracking-wide text-black shadow-[4px_4px_0px_0px_#000] transition-all hover:bg-[#e55a5a] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? "shortening…" : "submit"}
                        </button>
                    </form>
                </div>
            </div>
        );
    }

    // ── Result View ────────────────────────────────────────
    return (
        <div className="min-h-screen bg-white font-['Space_Grotesk',sans-serif] flex items-center justify-center p-4 sm:p-6">
            <div className="w-full max-w-3xl border-4 border-black bg-white p-5 sm:p-8 shadow-[6px_6px_0px_0px_#000] sm:shadow-[8px_8px_0px_0px_#000]">
                <div className="flex items-center gap-3 sm:gap-4">
                    <span className="text-2xl sm:text-4xl shrink-0">✅</span>
                    <h2 className="text-2xl sm:text-4xl text-black font-black uppercase tracking-tighter">
                        Link ready
                    </h2>
                </div>

                <div className="mt-5 sm:mt-6 border-y-4 border-black py-5 sm:py-6">
                    <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-black">
                        Your short URL
                    </p>
                    <div className="mt-2 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-4">
                        <a
                            href={shortUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-lg sm:text-2xl md:text-3xl font-black tracking-tight text-black underline decoration-[#FF6B6B] decoration-4 underline-offset-4 hover:text-[#FF6B6B] break-all"
                        >
                            {shortUrl}
                        </a>
                        <button
                            onClick={handleCopy}
                            className={`h-11 sm:h-12 shrink-0 border-4 border-black px-5 sm:px-6 font-bold uppercase tracking-wide transition-all hover:bg-black hover:text-white active:translate-x-[2px] active:translate-y-[2px] active:shadow-none ${
                                copied
                                    ? "bg-black text-white"
                                    : "bg-white text-black shadow-[4px_4px_0px_0px_#000]"
                            }`}
                        >
                            {copied ? "copied!" : "copy"}
                        </button>
                    </div>
                </div>

                <div className="mt-5 sm:mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-black">
                            Shortcode
                        </p>
                        <p className="font-mono text-lg sm:text-xl text-black font-bold break-all">
                            {shortCode}
                        </p>
                    </div>
                    {createdAt && (
                        <div className="min-w-0">
                            <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-black">
                                Created
                            </p>
                            <p className="text-base sm:text-xl text-black font-bold">
                                {formatDate(createdAt)}
                            </p>
                        </div>
                    )}
                    {originalUrl && (
                        <div className="min-w-0 sm:col-span-1">
                            <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-black">
                                Original
                            </p>
                            <p
                                className="truncate text-black text-base sm:text-lg font-bold"
                                title={originalUrl}
                            >
                                {originalUrl}
                            </p>
                        </div>
                    )}
                </div>

                <button
                    onClick={handleReset}
                    className="mt-6 sm:mt-8 h-11 sm:h-12 w-full sm:w-auto border-4 border-black bg-[#FFD93D] px-6 sm:px-8 font-bold uppercase tracking-wide text-black shadow-[4px_4px_0px_0px_#000] transition-all hover:bg-[#f0cc3a] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
                >
                    shorten another
                </button>
            </div>
        </div>
    );
};

export default Shortener;