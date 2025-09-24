import React, { useRef, useEffect } from 'react';

// Lightweight rich text-like editor using contenteditable to avoid heavy deps
export default function RichTextEditor({ value, onChange, error, touched }) {
  const ref = useRef(null);

  useEffect(() => {
    if (ref.current && value !== undefined) {
      ref.current.innerHTML = value || '';
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const exec = (cmd) => {
    document.execCommand(cmd, false, undefined);
  };

  const handleInput = () => {
    if (ref.current) {
      onChange(ref.current.innerHTML);
    }
  };

  return (
    <div>
      <div className="flex gap-2 mb-2">
        <button type="button" className="px-2 py-1 text-xs border rounded" onClick={() => exec('bold')}>Bold</button>
        <button type="button" className="px-2 py-1 text-xs border rounded" onClick={() => exec('italic')}>Italic</button>
        <button type="button" className="px-2 py-1 text-xs border rounded" onClick={() => exec('underline')}>Underline</button>
      </div>
      <div
        ref={ref}
        contentEditable
        onInput={handleInput}
        className="min-h-[120px] p-3 border rounded focus:outline-none"
        suppressContentEditableWarning
      />
      {touched && error && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
    </div>
  );
}
