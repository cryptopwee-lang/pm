"use client";

import { useState, FormEvent } from "react";
import { CATEGORIES, Category } from "@/data/tools";

type Platform = "Polymarket" | "Kalshi" | "Manifold" | "Opinion" | "Metaculus" | "Other";
const PLATFORMS: Platform[] = ["Polymarket", "Kalshi", "Manifold", "Opinion", "Metaculus", "Other"];

interface FormData {
  name: string;
  websiteUrl: string;
  shortDescription: string;
  longDescription: string;
  categories: Category[];
  platforms: Platform[];
  twitterHandle: string;
}

interface Errors {
  name?: string;
  websiteUrl?: string;
  shortDescription?: string;
  longDescription?: string;
  categories?: string;
  platforms?: string;
}

/**
 * Submit Tool form with client-side validation and a success confirmation state.
 */
export default function SubmitForm() {
  const [form, setForm] = useState<FormData>({
    name: "",
    websiteUrl: "",
    shortDescription: "",
    longDescription: "",
    categories: [],
    platforms: [],
    twitterHandle: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  function validate(): boolean {
    const newErrors: Errors = {};
    if (!form.name.trim()) newErrors.name = "Tool name is required.";
    if (!form.websiteUrl.trim()) {
      newErrors.websiteUrl = "Website URL is required.";
    } else {
      try {
        new URL(form.websiteUrl);
      } catch {
        newErrors.websiteUrl = "Please enter a valid URL (include https://).";
      }
    }
    if (!form.shortDescription.trim()) {
      newErrors.shortDescription = "Short description is required.";
    } else if (form.shortDescription.length > 160) {
      newErrors.shortDescription = "Short description must be 160 characters or fewer.";
    }
    if (!form.longDescription.trim()) newErrors.longDescription = "Long description is required.";
    if (form.categories.length === 0) newErrors.categories = "Select at least one category.";
    if (form.platforms.length === 0) newErrors.platforms = "Select at least one platform.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (validate()) {
      // In MVP, just show success state — no actual API call
      setSubmitted(true);
    }
  }

  function toggleArray<T>(arr: T[], value: T): T[] {
    return arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value];
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="mb-4 text-6xl">🎉</div>
        <h2 className="text-2xl font-bold text-white mb-2">Thank you for your submission!</h2>
        <p className="text-gray-400 max-w-md">
          We&apos;ve received your tool listing request for <strong className="text-white">{form.name}</strong>.
          Our team will review it and add it to the directory within 2–3 business days.
        </p>
        <button
          onClick={() => {
            setSubmitted(false);
            setForm({ name: "", websiteUrl: "", shortDescription: "", longDescription: "", categories: [], platforms: [], twitterHandle: "" });
          }}
          className="mt-8 rounded-lg border border-[#30363d] px-6 py-2.5 text-sm font-medium text-gray-300 hover:border-violet-500/50 hover:text-white transition-colors"
        >
          Submit another tool
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {/* Tool Name */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1.5">
          Tool Name <span className="text-red-400">*</span>
        </label>
        <input
          type="text"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="e.g. PolyTracker Pro"
          className={`w-full rounded-lg border bg-[#161b22] px-3 py-2.5 text-sm text-white placeholder-gray-500
            focus:outline-none focus:ring-1 focus:ring-violet-500 ${errors.name ? "border-red-500" : "border-[#30363d] focus:border-violet-500"}`}
        />
        {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
      </div>

      {/* Website URL */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1.5">
          Website URL <span className="text-red-400">*</span>
        </label>
        <input
          type="url"
          value={form.websiteUrl}
          onChange={(e) => setForm({ ...form, websiteUrl: e.target.value })}
          placeholder="https://yourtool.com"
          className={`w-full rounded-lg border bg-[#161b22] px-3 py-2.5 text-sm text-white placeholder-gray-500
            focus:outline-none focus:ring-1 focus:ring-violet-500 ${errors.websiteUrl ? "border-red-500" : "border-[#30363d] focus:border-violet-500"}`}
        />
        {errors.websiteUrl && <p className="mt-1 text-xs text-red-400">{errors.websiteUrl}</p>}
      </div>

      {/* Short Description */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1.5">
          Short Description <span className="text-red-400">*</span>
          <span className="ml-2 text-xs text-gray-500">({form.shortDescription.length}/160)</span>
        </label>
        <input
          type="text"
          value={form.shortDescription}
          onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
          placeholder="One-sentence description shown in tool cards"
          maxLength={160}
          className={`w-full rounded-lg border bg-[#161b22] px-3 py-2.5 text-sm text-white placeholder-gray-500
            focus:outline-none focus:ring-1 focus:ring-violet-500 ${errors.shortDescription ? "border-red-500" : "border-[#30363d] focus:border-violet-500"}`}
        />
        {errors.shortDescription && <p className="mt-1 text-xs text-red-400">{errors.shortDescription}</p>}
      </div>

      {/* Long Description */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1.5">
          Full Description <span className="text-red-400">*</span>
        </label>
        <textarea
          value={form.longDescription}
          onChange={(e) => setForm({ ...form, longDescription: e.target.value })}
          placeholder="Describe your tool in detail — what it does, who it's for, and what makes it unique. Supports multiple paragraphs."
          rows={6}
          className={`w-full rounded-lg border bg-[#161b22] px-3 py-2.5 text-sm text-white placeholder-gray-500
            focus:outline-none focus:ring-1 focus:ring-violet-500 resize-y ${errors.longDescription ? "border-red-500" : "border-[#30363d] focus:border-violet-500"}`}
        />
        {errors.longDescription && <p className="mt-1 text-xs text-red-400">{errors.longDescription}</p>}
      </div>

      {/* Categories */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Categories <span className="text-red-400">*</span>
        </label>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {CATEGORIES.map((cat) => (
            <label
              key={cat}
              className={`flex cursor-pointer items-center gap-2 rounded-lg border p-2.5 text-sm transition-colors ${
                form.categories.includes(cat)
                  ? "border-violet-500/50 bg-violet-500/10 text-violet-300"
                  : "border-[#30363d] text-gray-400 hover:border-violet-500/30 hover:text-gray-300"
              }`}
            >
              <input
                type="checkbox"
                className="h-3.5 w-3.5 rounded accent-violet-500"
                checked={form.categories.includes(cat)}
                onChange={() => setForm({ ...form, categories: toggleArray(form.categories, cat) })}
              />
              {cat}
            </label>
          ))}
        </div>
        {errors.categories && <p className="mt-1 text-xs text-red-400">{errors.categories}</p>}
      </div>

      {/* Platforms */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Supported Platforms <span className="text-red-400">*</span>
        </label>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {PLATFORMS.map((p) => (
            <label
              key={p}
              className={`flex cursor-pointer items-center gap-2 rounded-lg border p-2.5 text-sm transition-colors ${
                form.platforms.includes(p)
                  ? "border-violet-500/50 bg-violet-500/10 text-violet-300"
                  : "border-[#30363d] text-gray-400 hover:border-violet-500/30 hover:text-gray-300"
              }`}
            >
              <input
                type="checkbox"
                className="h-3.5 w-3.5 rounded accent-violet-500"
                checked={form.platforms.includes(p)}
                onChange={() => setForm({ ...form, platforms: toggleArray(form.platforms, p) })}
              />
              {p}
            </label>
          ))}
        </div>
        {errors.platforms && <p className="mt-1 text-xs text-red-400">{errors.platforms}</p>}
      </div>

      {/* Twitter Handle */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1.5">
          Team Twitter Handle <span className="text-gray-500">(optional)</span>
        </label>
        <input
          type="text"
          value={form.twitterHandle}
          onChange={(e) => setForm({ ...form, twitterHandle: e.target.value })}
          placeholder="@yourhandle"
          className="w-full rounded-lg border border-[#30363d] bg-[#161b22] px-3 py-2.5 text-sm text-white placeholder-gray-500
            focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500"
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="w-full rounded-lg bg-violet-600 py-3 text-sm font-semibold text-white hover:bg-violet-500 transition-colors"
      >
        Submit Tool for Review
      </button>
    </form>
  );
}
