import React, { useState } from 'react';

export default function ImageInput({ value, onChange, error, touched }) {
  const [mode, setMode] = useState(value?.startsWith('data:') ? 'file' : 'url');
  const [preview, setPreview] = useState(value || '');

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result;
      setPreview(base64);
      onChange(base64);
    };
    reader.readAsDataURL(file);
  };

  const handleUrlChange = (e) => {
    const url = e.target.value;
    setPreview(url);
    onChange(url);
  };

  return (
    <div>
      <div className="flex items-center gap-3 mb-2">
        <label className="text-sm font-medium text-gray-700">Image</label>
        <div className="flex gap-2">
          <button
            type="button"
            className={`px-2 py-1 text-xs rounded border ${mode === 'url' ? 'bg-blue-600 text-white' : 'bg-white'}`}
            onClick={() => setMode('url')}
          >
            URL
          </button>
          <button
            type="button"
            className={`px-2 py-1 text-xs rounded border ${mode === 'file' ? 'bg-blue-600 text-white' : 'bg-white'}`}
            onClick={() => setMode('file')}
          >
            Upload
          </button>
        </div>
      </div>

      {mode === 'url' ? (
        <input
          type="url"
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          placeholder="https://example.com/image.jpg"
          value={typeof value === 'string' ? value : ''}
          onChange={handleUrlChange}
        />
      ) : (
        <input
          type="file"
          accept="image/*"
          className="mt-1 block w-full text-sm text-gray-700"
          onChange={handleFileChange}
        />
      )}

      {touched && error && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}

      {preview && (
        <div className="mt-3">
          <img src={preview} alt="Preview" className="h-32 w-32 object-cover rounded border" />
        </div>
      )}
    </div>
  );
}
