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
            <div className="min-h-screen bg-[#FFFDF5] font-['Space_Grotesk',sans-serif] flex items-center justify-center p-4">
                <div className="w-full max-w-2xl border-4 border-black bg-white p-8 shadow-[8px_8px_0px_0px_#000]">
                    <h1 className="text-5xl font-black uppercase tracking-tighter leading-none">
                        <span className="bg-[#FF6B6B] px-2">Shorten</span>{" "}
                        <span className="bg-[#FFD93D] px-2">URL</span>
                    </h1>
                    <p className="mt-2 text-xl font-bold uppercase tracking-wide text-black">
                        Paste your long link – get a short one
                    </p>

                    <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                        <div>
                            <input
                                type="url"
                                placeholder="https://example.com/..."
                                value={url}
                                onChange={(e) => {
                                    setUrl(e.target.value);
                                    setError("");
                                }}
                                className={`h-14 w-full border-4 border-black bg-white px-4 text-xl font-bold uppercase text-black placeholder:text-black/50 focus:bg-[#FFD93D] focus:outline-none ${
                                    error ? "border-[#FF6B6B]" : "border-black"
                                }`}
                                disabled={loading}
                                required
                            />
                            {error && (
                                <p className="mt-2 font-bold uppercase text-[#FF6B6B]">
                                    {error}
                                </p>
                            )}
                        </div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="h-14 w-full border-4 border-black bg-[#FF6B6B] font-bold uppercase tracking-wide text-black shadow-[4px_4px_0px_0px_#000] transition-all hover:bg-[#e55a5a] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:opacity-50"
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
        <div className="min-h-screen bg-white font-['Space_Grotesk',sans-serif] flex items-center justify-center p-4">
            <div className="w-full max-w-3xl border-4 border-black bg-white p-8 shadow-[8px_8px_0px_0px_#000]">
                <div className="flex items-center gap-4">
                    <span className="text-4xl text-black">QuiLink - </span>
                    <h2 className="text-4xl text-black font-black uppercase tracking-tighter">Link ready</h2>
                </div>

                <div className="mt-6 border-y-4 border-black py-6">
                    <p className="text-sm font-bold uppercase tracking-widest text-black">Your short URL</p>
                    <div className="flex flex-wrap items-center gap-4">
                        <a
                            href={shortUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-3xl font-black uppercase tracking-tighter text-black underline decoration-[#FF6B6B] decoration-4 underline-offset-4 hover:text-[#FF6B6B]"
                        >
                            {shortUrl}
                        </a>
                        <button
                            onClick={handleCopy}
                            className={`h-12 border-4 border-black px-6 font-bold uppercase tracking-wide transition-all hover:bg-black hover:text-white active:translate-x-[2px] active:translate-y-[2px] active:shadow-none ${
                                copied
                                    ? "bg-black text-white"
                                    : "bg-white text-black shadow-[4px_4px_0px_0px_#000]"
                            }`}
                        >
                            {copied ? "copied!" : "copy"}
                        </button>
                    </div>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                        <p className="text-sm font-bold uppercase tracking-widest text-black">Shortcode</p>
                        <p className="font-mono text-xl text-black font-bold">{shortCode}</p>
                    </div>
                    {createdAt && (
                        <div>
                            <p className="text-sm font-bold uppercase tracking-widest text-black">Created</p>
                            <p className="text-xl text-black font-bold">{formatDate(createdAt)}</p>
                        </div>
                    )}
                    {originalUrl && (
                        <div className="sm:col-span-1">
                            <p className="text-sm font-bold uppercase tracking-widest text-black">Original</p>
                            <p className="truncate text-black text-lg font-bold" title={originalUrl}>
                                {originalUrl}
                            </p>
                        </div>
                    )}
                </div>

                <button
                    onClick={handleReset}
                    className="mt-8 h-12 border-4 border-black bg-[#FFD93D] px-8 font-bold uppercase tracking-wide shadow-[4px_4px_0px_0px_#000] transition-all hover:bg-[#f0cc3a] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
                >
                    shorten another
                </button>
            </div>
        </div>
    );
};

export default Shortener;