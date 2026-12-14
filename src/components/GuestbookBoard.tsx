'use client';

import React, { useState, useEffect } from 'react';
import { StickyNote } from '@/lib/db';
import JelloTitle from '@/components/JelloTitle';
import DraggableStickyNote from '@/components/DraggableStickyNote';

export default function GuestbookBoard() {
  const [notes, setNotes] = useState<StickyNote[]>([]);
  const [selectedColor, setSelectedColor] = useState<'yellow' | 'blue' | 'green' | 'pink' | 'cream'>('yellow');
  const [activeDraft, setActiveDraft] = useState<{ id: string; color: string } | null>(null);
  const [draftAuthor, setDraftAuthor] = useState('');
  const [draftMessage, setDraftMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const draftSeqRef = React.useRef(0);

  const fetchNotes = async () => {
    try {
      const res = await fetch('/api/guestbook');
      const data = await res.json();
      if (data.success) {
        setNotes(data.notes);
      }
    } catch (err) {
      console.error('Failed to load notes:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch('/api/guestbook');
        const data = await res.json();
        if (!cancelled && data.success) {
          setNotes(data.notes);
        }
      } catch (err) {
        console.error('Failed to load notes:', err);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const spawnNewDraft = (colorChoice?: 'yellow' | 'blue' | 'green' | 'pink' | 'cream') => {
    const chosenColor = colorChoice || selectedColor;
    setSelectedColor(chosenColor);
    draftSeqRef.current += 1;
    setActiveDraft({
      id: `draft-${draftSeqRef.current}`,
      color: chosenColor,
    });
    setDraftAuthor('');
    setDraftMessage('');
  };

  const handleSaveDraft = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeDraft || !draftAuthor.trim() || !draftMessage.trim()) return;

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/guestbook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          author: draftAuthor,
          message: draftMessage,
          color: activeDraft.color,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setActiveDraft(null);
        setDraftAuthor('');
        setDraftMessage('');
        fetchNotes();
      }
    } catch (err) {
      console.error('Failed to save note:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLike = async (id: string) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, likes: n.likes + 1 } : n))
    );

    try {
      await fetch('/api/guestbook', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });
    } catch (err) {
      console.error('Failed to update likes:', err);
    }
  };

  const handleDelete = async (id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
    try {
      await fetch(`/api/guestbook?id=${id}`, { method: 'DELETE' });
    } catch (err) {
      console.error('Failed to delete note:', err);
    }
  };

  return (
    <section id="guestbook" className="sky-section py-20 md:py-24 px-5 md:px-10">
      <div className="max-w-[1200px] mx-auto">
        <div className="mb-10 text-center max-w-2xl mx-auto reveal-on-scroll">
          <span className="wingly-pill-badge mb-3">before you go</span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white drop-shadow-sm">
            <JelloTitle text="Leave your mark 📌" />
          </h2>
          <p className="text-base md:text-lg text-white/90 mt-2">
            pin a sticky note — everyone here sees it live!
          </p>
        </div>

        {/* Color Spawn Picker Controls */}
        <div className="corkboard-controls reveal-on-scroll">
          <div className="color-spawn-picker">
            <span className="text-xs sm:text-sm font-semibold opacity-85">
              Pilih warna &amp; tempel:
            </span>
            {(['yellow', 'blue', 'green', 'pink', 'cream'] as const).map((c) => (
              <button
                key={c}
                type="button"
                className={`color-dot-btn ${selectedColor === c ? 'active' : ''}`}
                style={{ background: `var(--note-${c})` }}
                title={c.charAt(0).toUpperCase() + c.slice(1)}
                onClick={() => spawnNewDraft(c)}
                suppressHydrationWarning
              />
            ))}
          </div>
          <button
            className="px-6 py-3 rounded-full bg-[#e4fa6e] text-[#141a14] font-bold text-sm shadow-lg hover:-translate-y-0.5 transition cursor-pointer"
            id="spawn-note-btn"
            onClick={() => spawnNewDraft(selectedColor)}
            suppressHydrationWarning
            type="button"
          >
            ➕ Spawn Sticky Note On Board
          </button>
        </div>

        {/* Classic Corkboard Wooden Frame */}
        <div className="corkboard-frame reveal-on-scroll">
          <div className="corkboard-surface">
            {isLoading && notes.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px 0', color: '#2a241d', fontWeight: 600 }}>
                <span>Loading notes from Neon Database... ⌛</span>
              </div>
            ) : (
              <div className="corkboard-notes-grid" id="corkboard-notes-grid">
                {/* Active Draft Spawn Note Input Card */}
                {activeDraft && (
                  <form
                    onSubmit={handleSaveDraft}
                    className={`sticky-note-card note-theme-${activeDraft.color}`}
                    style={{ transform: 'rotate(-2deg)', border: '2px dashed #c0392b' }}
                  >
                    <div>
                      <textarea
                        style={{
                          background: 'transparent',
                          border: 'none',
                          outline: 'none',
                          width: '100%',
                          fontSize: '1.2rem',
                          fontFamily: 'var(--font-handwriting)',
                          fontWeight: 700,
                          color: '#2a241d',
                          resize: 'none',
                          padding: '0',
                          marginTop: '8px',
                        }}
                        rows={3}
                        placeholder="Write your note message..."
                        value={draftMessage}
                        onChange={(e) => setDraftMessage(e.target.value)}
                        required
                        autoFocus
                        maxLength={300}
                        suppressHydrationWarning
                      />
                    </div>
                    <div style={{ marginTop: '10px' }}>
                      <input
                        type="text"
                        style={{
                          background: 'transparent',
                          border: 'none',
                          borderBottom: '1px dashed rgba(42,36,29,0.4)',
                          outline: 'none',
                          width: '100%',
                          fontSize: '0.95rem',
                          fontFamily: 'var(--font-handwriting)',
                          fontWeight: 700,
                          color: '#2a241d',
                          padding: '2px 0',
                        }}
                        placeholder="— Your Name / Alias"
                        value={draftAuthor}
                        onChange={(e) => setDraftAuthor(e.target.value)}
                        required
                        maxLength={80}
                        suppressHydrationWarning
                      />
                      <div style={{ display: 'flex', gap: '8px', marginTop: '10px', justifyContent: 'flex-end' }}>
                        <button
                          type="button"
                          className="px-3 py-1 rounded-full bg-black/10 text-[#2a241d] text-xs font-bold cursor-pointer"
                          onClick={() => setActiveDraft(null)}
                          suppressHydrationWarning
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-3 py-1 rounded-full bg-[#1d221c] text-[#e4fa6e] text-xs font-bold cursor-pointer"
                          disabled={isSubmitting}
                          suppressHydrationWarning
                        >
                          {isSubmitting ? 'Saving...' : 'Pin Note 📌'}
                        </button>
                      </div>
                    </div>
                  </form>
                )}

                {/* Existing Saved Notes from Neon DB */}
                {notes.map((note, idx) => (
                  <DraggableStickyNote
                    key={note.id}
                    note={note}
                    index={idx}
                    onLike={handleLike}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            )}

            <div style={{ textAlign: 'center', marginTop: '18px', fontSize: '0.85rem', color: '#2a241d', fontWeight: 600 }}>
              🖐️ <strong>Tip:</strong> Drag &amp; reposition any sticky note around the corkboard!
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
