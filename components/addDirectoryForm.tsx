// components/addDirectoryForm.tsx
"use client";

import React, { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

type FormData = {
  name: string;
  description: string;
  category: string;
  rating: string;
  users: string;
  wallpapers: string;
  url: string;
  featured: boolean;
};

export function AddDirectoryForm({ onAdd }: { onAdd: () => void }) {
  const [form, setForm] = useState<FormData>({
    name: "",
    description: "",
    category: "",
    rating: "",
    users: "",
    wallpapers: "",
    url: "",
    featured: false,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState("");
  const [submitError, setSubmitError] = useState("");
  const refTop = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (success && refTop.current) {
      refTop.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [success]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type, checked } = e.target as any;
    setForm((s) => ({ ...s, [name]: type === "checkbox" ? checked : value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const validate = () => {
    const next: typeof errors = {};
    if (!form.name.trim()) next.name = "Nama wajib diisi.";
    if (!form.url.trim()) next.url = "URL wajib diisi.";
    else if (!/^https?:\/\//i.test(form.url.trim())) next.url = "URL harus diawali http:// atau https://";
    if (form.rating) {
      const r = parseFloat(form.rating);
      if (Number.isNaN(r) || r < 0 || r > 5) next.rating = "Rating harus angka antara 0 - 5.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");
    if (!validate()) return;

    setSubmitting(true);
    try {
      const payload = {
        ...form,
        rating: form.rating ? parseFloat(form.rating) : undefined,
      };

      const res = await fetch("/api/directories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const txt = await res.text().catch(() => null);
        throw new Error(txt || "Server error");
      }

      setSuccess("Sukses menambahkan resource.");
      setForm({
        name: "",
        description: "",
        category: "",
        rating: "",
        users: "",
        wallpapers: "",
        url: "",
        featured: false,
      });

      onAdd(); // refresh list &/ atau tutup form dari parent
      setTimeout(() => setSuccess(""), 3000);
    } catch (err: any) {
      console.error(err);
      setSubmitError("Gagal menyimpan. Coba lagi.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div ref={refTop} className="p-6 rounded-2xl border border-slate-700 bg-slate-900 text-slate-200 shadow-sm">
      {success && (
        <div className="mb-4 rounded-md bg-emerald-900/60 px-3 py-2 text-emerald-200">
          {success}
        </div>
      )}
      {submitError && (
        <div className="mb-4 rounded-md bg-red-900/60 px-3 py-2 text-red-200">
          {submitError}
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-300">Nama <span className="text-red-400">*</span></label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Unsplash, Wallhaven, dsb."
            className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500"
            aria-invalid={errors.name ? "true" : "false"}
            aria-describedby={errors.name ? "err-name" : undefined}
          />
          {errors.name && <p id="err-name" className="mt-1 text-sm text-red-400">{errors.name}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300">Deskripsi</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Singkat, 1-2 kalimat."
            rows={3}
            className="mt-1 w-full resize-y rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-slate-300">Kategori</label>
            <input
              name="category"
              value={form.category}
              onChange={handleChange}
              placeholder="Photography / Community / Mobile"
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300">Rating</label>
            <input
              name="rating"
              value={form.rating}
              onChange={handleChange}
              placeholder="0 - 5 (contoh: 4.8)"
              type="number"
              step="0.1"
              min="0"
              max="5"
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500"
              aria-invalid={errors.rating ? "true" : "false"}
            />
            {errors.rating && <p className="mt-1 text-sm text-red-400">{errors.rating}</p>}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-slate-300">Users (opsional)</label>
            <input
              name="users"
              value={form.users}
              onChange={handleChange}
              placeholder="1.2M+, 500K+, dsb."
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300">Wallpapers (opsional)</label>
            <input
              name="wallpapers"
              value={form.wallpapers}
              onChange={handleChange}
              placeholder="2M+, 50K+, dsb."
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300">URL <span className="text-red-400">*</span></label>
          <input
            name="url"
            value={form.url}
            onChange={handleChange}
            placeholder="https://example.com"
            type="url"
            className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500"
            aria-invalid={errors.url ? "true" : "false"}
            aria-describedby={errors.url ? "err-url" : undefined}
          />
          {errors.url && <p id="err-url" className="mt-1 text-sm text-red-400">{errors.url}</p>}
        </div>

        <div className="flex items-center gap-3">
          <label className="inline-flex items-center cursor-pointer select-none">
            <input
              type="checkbox"
              name="featured"
              checked={form.featured}
              onChange={handleChange}
              className="mr-2 h-4 w-4 rounded border-slate-600 bg-slate-800 text-violet-500 focus:ring-violet-500"
            />
            <span className="text-sm text-slate-300">Featured</span>
          </label>

          <div className="ml-auto text-sm text-slate-400">* wajib diisi</div>
        </div>

        <div>
          <Button type="submit" className="w-full" disabled={submitting}>
            {submitting ? "Menyimpan..." : "Tambahkan Resource"}
          </Button>
        </div>
      </form>
    </div>
  );
}
