'use client';

import { useState, useRef, useEffect } from 'react';
import { parseGPX, gpxToSVGPath, calculateDistance } from '@/lib/gpx';
import Link from 'next/link';

interface RouteFormData {
  name: string;
  description: string;
  shape_category: string;
  activity_type: 'run' | 'cycle' | 'both';
  difficulty: 'easy' | 'moderate' | 'hard';
  area: string;
  tags: string;
  distance_km: string;
  elevation_gain_m: string;
}

const SHAPE_CATEGORIES = [
  'animal', 'symbol', 'letter', 'number', 'object', 'person', 'vehicle', 'other',
];

const MANCHESTER_AREAS = [
  'Manchester City Centre', 'Northern Quarter', 'Ancoats', 'Castlefield',
  'Didsbury', 'Chorlton', 'Salford Quays', 'Heaton Park', 'Levenshulme',
  'Hulme', 'Rusholme', 'Fallowfield', 'Withington', 'Stretford', 'Other',
];

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  const [gpxFile, setGpxFile] = useState<File | null>(null);
  const [gpxPreviewPath, setGpxPreviewPath] = useState('');
  const [uploading, setUploading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState<RouteFormData>({
    name: '',
    description: '',
    shape_category: 'symbol',
    activity_type: 'run',
    difficulty: 'moderate',
    area: 'Manchester City Centre',
    tags: '',
    distance_km: '',
    elevation_gain_m: '',
  });

  // Check session
  useEffect(() => {
    setAuthed(sessionStorage.getItem('admin_authed') === 'true');
  }, []);

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    const adminPass = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || 'admin';
    if (password === adminPass) {
      sessionStorage.setItem('admin_authed', 'true');
      setAuthed(true);
    } else {
      setAuthError('Incorrect password');
    }
  }

  function handleGPXChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setGpxFile(file);

    const reader = new FileReader();
    reader.onload = (ev) => {
      const text = ev.target?.result as string;
      const points = parseGPX(text);
      setGpxPreviewPath(gpxToSVGPath(points, 200));
      const dist = calculateDistance(points);
      if (dist > 0) setForm((f) => ({ ...f, distance_km: dist.toString() }));
    };
    reader.readAsText(file);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!gpxFile) { setError('Please select a GPX file'); return; }
    if (!form.name.trim()) { setError('Route name is required'); return; }

    setUploading(true);
    setError('');
    setSuccess('');

    try {
      const { createClient } = await import('@supabase/supabase-js');
      const supabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      );

      const fileName = `${Date.now()}-${gpxFile.name.replace(/\s+/g, '-')}`;
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('gpx-files')
        .upload(fileName, gpxFile, { contentType: 'application/gpx+xml' });

      if (uploadError) throw new Error(uploadError.message);

      const { data: urlData } = supabase.storage.from('gpx-files').getPublicUrl(uploadData.path);

      const { error: insertError } = await supabase.from('routes').insert({
        name: form.name.trim(),
        description: form.description.trim() || null,
        shape_category: form.shape_category,
        activity_type: form.activity_type,
        difficulty: form.difficulty,
        area: form.area,
        tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
        distance_km: parseFloat(form.distance_km) || 0,
        elevation_gain_m: form.elevation_gain_m ? parseFloat(form.elevation_gain_m) : null,
        gpx_url: urlData.publicUrl,
      });

      if (insertError) throw new Error(insertError.message);

      setSuccess(`Route "${form.name}" added successfully!`);
      setGpxFile(null);
      setGpxPreviewPath('');
      if (fileRef.current) fileRef.current.value = '';
      setForm({
        name: '', description: '', shape_category: 'symbol',
        activity_type: 'run', difficulty: 'moderate',
        area: 'Manchester City Centre', tags: '', distance_km: '', elevation_gain_m: '',
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
    }
  }

  if (!authed) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <div className="w-full max-w-sm">
          <h1 className="text-2xl font-bold text-white mb-2">Admin</h1>
          <p className="text-sm text-gray-500 mb-8">Enter the admin password to manage routes</p>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full bg-[#111118] border border-[#1e1e2e] rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#fc4c02]/50"
            />
            {authError && <p className="text-xs text-red-400">{authError}</p>}
            <button
              type="submit"
              className="w-full bg-[#fc4c02] hover:bg-[#e04400] text-white font-semibold py-3 rounded-xl transition-colors"
            >
              Log in
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Add a route</h1>
          <p className="text-sm text-gray-500 mt-1">Upload a GPX file and fill in the route details</p>
        </div>
        <Link href="/" className="text-sm text-gray-500 hover:text-white transition-colors">
          View site
        </Link>
      </div>

      {success && (
        <div className="mb-6 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm rounded-xl px-4 py-3">
          {success}
        </div>
      )}
      {error && (
        <div className="mb-6 bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-xl px-4 py-3">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* GPX upload */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">GPX File *</label>
          <div
            onClick={() => fileRef.current?.click()}
            className="border-2 border-dashed border-[#1e1e2e] hover:border-[#fc4c02]/40 rounded-xl p-8 text-center cursor-pointer transition-colors"
          >
            {gpxPreviewPath ? (
              <div className="flex flex-col items-center gap-3">
                <svg viewBox="0 0 200 200" width={120} height={120} aria-hidden>
                  <path d={gpxPreviewPath} fill="none" stroke="#fc4c02" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <p className="text-sm text-gray-400">{gpxFile?.name}</p>
                <p className="text-xs text-gray-600">Click to change</p>
              </div>
            ) : (
              <>
                <svg className="w-10 h-10 text-gray-600 mx-auto mb-3" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
                </svg>
                <p className="text-sm text-gray-400">Drop GPX file here or <span className="text-[#fc4c02]">browse</span></p>
                <p className="text-xs text-gray-600 mt-1">.gpx files only</p>
              </>
            )}
          </div>
          <input ref={fileRef} type="file" accept=".gpx" onChange={handleGPXChange} className="hidden" />
        </div>

        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Route name *</label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            placeholder="e.g. Manchester Bee"
            className="w-full bg-[#111118] border border-[#1e1e2e] rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#fc4c02]/50"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
          <textarea
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            rows={3}
            placeholder="Describe the route — area, highlights, tips..."
            className="w-full bg-[#111118] border border-[#1e1e2e] rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#fc4c02]/50 resize-none"
          />
        </div>

        {/* Two columns */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Activity type</label>
            <select
              value={form.activity_type}
              onChange={(e) => setForm((f) => ({ ...f, activity_type: e.target.value as 'run' | 'cycle' | 'both' }))}
              className="w-full bg-[#111118] border border-[#1e1e2e] rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#fc4c02]/50"
            >
              <option value="run">Run</option>
              <option value="cycle">Cycle</option>
              <option value="both">Both</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Difficulty</label>
            <select
              value={form.difficulty}
              onChange={(e) => setForm((f) => ({ ...f, difficulty: e.target.value as 'easy' | 'moderate' | 'hard' }))}
              className="w-full bg-[#111118] border border-[#1e1e2e] rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#fc4c02]/50"
            >
              <option value="easy">Easy</option>
              <option value="moderate">Moderate</option>
              <option value="hard">Hard</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Shape category</label>
            <select
              value={form.shape_category}
              onChange={(e) => setForm((f) => ({ ...f, shape_category: e.target.value }))}
              className="w-full bg-[#111118] border border-[#1e1e2e] rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#fc4c02]/50"
            >
              {SHAPE_CATEGORIES.map((c) => (
                <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Area</label>
            <select
              value={form.area}
              onChange={(e) => setForm((f) => ({ ...f, area: e.target.value }))}
              className="w-full bg-[#111118] border border-[#1e1e2e] rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#fc4c02]/50"
            >
              {MANCHESTER_AREAS.map((a) => (
                <option key={a} value={a}>{a}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Distance (km)</label>
            <input
              type="number"
              step="0.1"
              value={form.distance_km}
              onChange={(e) => setForm((f) => ({ ...f, distance_km: e.target.value }))}
              placeholder="Auto-calculated"
              className="w-full bg-[#111118] border border-[#1e1e2e] rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#fc4c02]/50"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Elevation gain (m)</label>
            <input
              type="number"
              step="1"
              value={form.elevation_gain_m}
              onChange={(e) => setForm((f) => ({ ...f, elevation_gain_m: e.target.value }))}
              placeholder="Optional"
              className="w-full bg-[#111118] border border-[#1e1e2e] rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#fc4c02]/50"
            />
          </div>
        </div>

        {/* Tags */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Tags</label>
          <input
            type="text"
            value={form.tags}
            onChange={(e) => setForm((f) => ({ ...f, tags: e.target.value }))}
            placeholder="bee, northern-quarter, iconic (comma separated)"
            className="w-full bg-[#111118] border border-[#1e1e2e] rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#fc4c02]/50"
          />
        </div>

        <button
          type="submit"
          disabled={uploading}
          className="w-full flex items-center justify-center gap-2 bg-[#fc4c02] hover:bg-[#e04400] disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-xl transition-colors"
        >
          {uploading ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Uploading...
            </>
          ) : (
            'Add route'
          )}
        </button>
      </form>
    </div>
  );
}
