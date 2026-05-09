"use client";
import React, { useState, useRef, useEffect } from 'react';
import { useMap } from 'react-leaflet';
import { places, CATEGORIES } from '../data/locations';

interface Result {
  name: string;
  desc: string;
  emoji: string;
  position: [number, number];
}

export default function SearchBar() {
  const map = useMap();
  const [query, setQuery]       = useState('');
  const [results, setResults]   = useState<Result[]>([]);
  const [open, setOpen]         = useState(false);
  const [focused, setFocused]   = useState(false);
  const inputRef                = useRef<HTMLInputElement>(null);
  const wrapperRef              = useRef<HTMLDivElement>(null);

  // Query change hone par filter karo
  useEffect(() => {
    const q = query.trim().toLowerCase();
    if (!q) { setResults([]); return; }
    const filtered = places
      .filter(p => p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q))
      .slice(0, 6)
      .map(p => ({
        name:     p.name,
        desc:     p.desc,
        emoji:    CATEGORIES[p.category].emoji,
        position: p.position,
      }));
    setResults(filtered);
    setOpen(true);
  }, [query]);

  // Outside click par close karo
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
        setFocused(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleSelect = (pos: [number, number], name: string) => {
    map.flyTo(pos, 18, { duration: 1.2 });
    setQuery(name);
    setOpen(false);
    setFocused(false);
    inputRef.current?.blur();
  };

  const handleClear = () => {
    setQuery('');
    setResults([]);
    setOpen(false);
    inputRef.current?.focus();
  };

  return (
    <div
      ref={wrapperRef}
      style={{
        position:   'absolute',
        top:        12,
        right:      12,
        zIndex:     1000,
        width:      focused || query ? 280 : 44,
        transition: 'width 0.25s cubic-bezier(.4,0,.2,1)',
      }}
    >
      {/* Input row */}
      <div style={{
        display:        'flex',
        alignItems:     'center',
        background:     'rgba(255,255,255,0.97)',
        borderRadius:   999,
        boxShadow:      focused ? '0 4px 24px rgba(37,99,235,0.18)' : '0 2px 12px rgba(0,0,0,0.15)',
        border:         focused ? '2px solid #2563eb' : '2px solid transparent',
        overflow:       'hidden',
        transition:     'box-shadow 0.2s, border 0.2s',
        height:         44,
        paddingRight:   4,
      }}>
        {/* Search icon button */}
        <button
          onClick={() => { setFocused(true); setTimeout(() => inputRef.current?.focus(), 50); }}
          style={{
            width:           44,
            height:          44,
            minWidth:        44,
            background:      '#2563eb',
            border:          'none',
            borderRadius:    999,
            cursor:          'pointer',
            display:         'flex',
            alignItems:      'center',
            justifyContent:  'center',
            flexShrink:      0,
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
            stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"/>
            <path d="m21 21-4.35-4.35"/>
          </svg>
        </button>

        {/* Input */}
        <input
          ref={inputRef}
          value={query}
          onChange={e => setQuery(e.target.value)}
          onFocus={() => { setFocused(true); if (results.length) setOpen(true); }}
          placeholder="Building search karein..."
          style={{
            flex:       1,
            border:     'none',
            outline:    'none',
            background: 'transparent',
            fontSize:   13,
            fontWeight: 500,
            color:      '#1f2937',
            padding:    '0 6px',
            opacity:    focused || query ? 1 : 0,
            width:      focused || query ? 'auto' : 0,
            transition: 'opacity 0.2s',
          }}
        />

        {/* Clear button */}
        {query && (
          <button onClick={handleClear} style={{
            width:           28,
            height:          28,
            minWidth:        28,
            background:      '#f3f4f6',
            border:          'none',
            borderRadius:    999,
            cursor:          'pointer',
            display:         'flex',
            alignItems:      'center',
            justifyContent:  'center',
            color:           '#6b7280',
            fontSize:        16,
            flexShrink:      0,
          }}>×</button>
        )}
      </div>

      {/* Dropdown results */}
      {open && (
        <div style={{
          position:     'absolute',
          top:          'calc(100% + 8px)',
          right:        0,
          width:        280,
          background:   'rgba(255,255,255,0.98)',
          borderRadius: 16,
          boxShadow:    '0 8px 32px rgba(0,0,0,0.15)',
          overflow:     'hidden',
          border:       '1px solid #f1f5f9',
        }}>
          {results.length === 0 ? (
            <div style={{ padding: '14px 16px', color: '#9ca3af', fontSize: 13, display: 'flex', alignItems: 'center', gap: 8 }}>
              <span>🔍</span> Koi building nahi mili
            </div>
          ) : (
            results.map((r, i) => (
              <button
                key={i}
                onClick={() => handleSelect(r.position, r.name)}
                style={{
                  display:        'flex',
                  alignItems:     'center',
                  gap:            10,
                  width:          '100%',
                  padding:        '10px 14px',
                  border:         'none',
                  borderBottom:   i < results.length - 1 ? '1px solid #f8fafc' : 'none',
                  background:     'transparent',
                  cursor:         'pointer',
                  textAlign:      'left',
                  transition:     'background 0.15s',
                }}
                onMouseEnter={e => (e.currentTarget.style.background = '#eff6ff')}
                onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
              >
                <span style={{ fontSize: 20, minWidth: 28, textAlign: 'center' }}>{r.emoji}</span>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: '#1f2937' }}>{r.name}</div>
                  <div style={{ fontSize: 11, color: '#9ca3af', marginTop: 1 }}>{r.desc}</div>
                </div>
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}
