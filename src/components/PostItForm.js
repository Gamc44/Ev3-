import React, { useState } from 'react';

const PostItForm = ({ onAddPost }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [important, setImportant] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description.trim()) {
      setError('La descripción es obligatoria');
      return;
    }
    setError('');
    const newPost = {
      id: Date.now(),
      title: title.trim() || 'Sin título',
      description: description.trim(),
      important: important
    };
    onAddPost(newPost);
    setTitle('');
    setDescription('');
    setImportant(false);
  };

  return (
    <div style={{ backgroundColor: 'transparent', padding: '10px 0', marginBottom: '20px', fontFamily: 'Arial, sans-serif' }}>
      {error && <div style={{ color: '#ff6b6b', marginBottom: '10px' }}>⚠️ {error}</div>}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '15px', justifyContent: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <label style={{ fontWeight: 'bold', color: '#fff', fontSize: '14px' }}>Título</label>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Ingresa un título..." style={{ padding: '6px 10px', fontSize: '14px', border: '1px solid #ccc', borderRadius: '0', width: '150px', fontFamily: 'Arial, sans-serif' }} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <label style={{ fontWeight: 'bold', color: '#fff', fontSize: '14px' }}>Descripción</label>
          <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Describe tu nota..." style={{ padding: '6px 10px', fontSize: '14px', border: '1px solid #ccc', borderRadius: '0', width: '180px', fontFamily: 'Arial, sans-serif' }} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <input type="checkbox" checked={important} onChange={(e) => setImportant(e.target.checked)} style={{ width: '16px', height: '16px', cursor: 'pointer' }} />
          <label style={{ fontWeight: 'bold', color: '#fff', fontSize: '14px', cursor: 'pointer' }}>Importante!</label>
        </div>
        <button type="submit" style={{ backgroundColor: '#111', color: '#FFFFCC', padding: '6px 20px', border: 'none', borderRadius: '0', fontSize: '14px', fontWeight: 'bold', cursor: 'pointer', fontFamily: 'Arial, sans-serif' }}>AGREGAR</button>
      </form>
    </div>
  );
};

export default PostItForm;