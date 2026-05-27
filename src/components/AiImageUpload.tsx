'use client';

import { useState, useRef } from 'react';
import { NutritionResult } from '@/types';
import AiResultCard from './AiResultCard';

interface Props {
  onAdd: (result: NutritionResult) => Promise<void>;
}

function Spinner() {
  return (
    <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin shrink-0" />
  );
}

function UploadIcon({ dragging }: { dragging: boolean }) {
  return (
    <svg
      className={`w-8 h-8 transition-colors ${dragging ? 'text-emerald-400' : 'text-slate-300'}`}
      viewBox="0 0 32 32"
      fill="none"
    >
      <rect x="3" y="3" width="26" height="26" rx="5" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M16 21V11M16 11l-4 4M16 11l4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M8 25h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
      <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M11 11l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function AlertIcon() {
  return (
    <svg className="w-4 h-4 mt-0.5 shrink-0 text-red-400" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 5v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="8" cy="11.5" r="0.75" fill="currentColor" />
    </svg>
  );
}

export default function AiImageUpload({ onAdd }: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<NutritionResult[]>([]);
  const [added, setAdded] = useState<Set<number>>(new Set());
  const [dragging, setDragging] = useState(false);

  const acceptFile = (f: File) => {
    if (preview) URL.revokeObjectURL(preview);
    setFile(f);
    setPreview(URL.createObjectURL(f));
    setResults([]);
    setError(null);
    setAdded(new Set());
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) acceptFile(f);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files?.[0];
    if (f && f.type.startsWith('image/')) acceptFile(f);
  };

  const analyze = async () => {
    if (!file || loading) return;
    setLoading(true);
    setError(null);
    setResults([]);
    setAdded(new Set());

    const formData = new FormData();
    formData.append('image', file);

    try {
      const res = await fetch('/api/ai/image', { method: 'POST', body: formData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Image analysis failed');
      if (!data.foods?.length) throw new Error('No foods detected. Try a clearer photo.');
      setResults(data.foods);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (result: NutritionResult, index: number) => {
    await onAdd(result);
    setAdded(prev => new Set([...prev, index]));
  };

  const handleAddAll = async () => {
    for (let i = 0; i < results.length; i++) {
      if (!added.has(i)) await handleAdd(results[i], i);
    }
  };

  const allAdded = results.length > 0 && added.size === results.length;

  return (
    <div className="flex flex-col gap-4">
      {/* Drop zone */}
      <div
        onClick={() => !loading && fileInputRef.current?.click()}
        onDrop={handleDrop}
        onDragOver={e => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        className={`relative border-2 border-dashed rounded-2xl transition-all overflow-hidden ${
          loading
            ? 'border-slate-200 cursor-not-allowed opacity-60'
            : dragging
            ? 'border-emerald-400 bg-emerald-50 cursor-copy'
            : 'border-slate-200 hover:border-emerald-300 hover:bg-slate-50 cursor-pointer'
        }`}
      >
        {preview ? (
          <div className="flex flex-col items-center gap-3 p-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={preview}
              alt="Meal preview"
              className="max-h-56 w-full object-contain rounded-xl"
            />
            {!loading && (
              <p className="text-xs text-slate-400">Click to choose a different photo</p>
            )}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3 py-12 px-8">
            <UploadIcon dragging={dragging} />
            <div className="text-center">
              <p className="text-sm font-medium text-slate-600">
                {dragging ? 'Drop to analyze' : 'Upload a photo of your meal'}
              </p>
              <p className="text-xs text-slate-400 mt-1">
                Click or drag & drop · JPEG, PNG, WebP, HEIC
              </p>
            </div>
          </div>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif,image/heic"
        onChange={handleFileChange}
        className="hidden"
      />

      {file && (
        <button
          onClick={analyze}
          disabled={loading}
          className="flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95 text-white text-sm font-semibold rounded-xl px-5 py-3 transition-all cursor-pointer"
        >
          {loading ? (
            <>
              <Spinner /> Analyzing photo…
            </>
          ) : (
            <>
              <SearchIcon /> Analyze Photo
            </>
          )}
        </button>
      )}

      {error && (
        <div className="flex items-start gap-3 bg-red-50 border border-red-100 text-red-700 text-sm rounded-xl px-4 py-3">
          <AlertIcon />
          <span>{error}</span>
        </div>
      )}

      {results.length > 0 && (
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <p className="text-xs text-slate-400">
              Found {results.length} {results.length === 1 ? 'item' : 'items'} — confirm what to
              add
            </p>
            {results.length > 1 && (
              <button
                onClick={handleAddAll}
                disabled={allAdded}
                className={`text-xs font-semibold rounded-lg px-3 py-1.5 transition-all active:scale-95 ${
                  allAdded
                    ? 'bg-emerald-100 text-emerald-700 cursor-default'
                    : 'bg-slate-800 hover:bg-slate-700 text-white cursor-pointer'
                }`}
              >
                {allAdded ? '✓ All Added' : 'Add All'}
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {results.map((result, i) => (
              <AiResultCard
                key={i}
                result={result}
                onAdd={() => handleAdd(result, i)}
                added={added.has(i)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
