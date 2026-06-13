import { useState } from 'react';

function AddForm({ onAdd }) {
  const [text, setText] = useState('');

  function submit(e) {
    e.preventDefault();
    const value = text.trim();
    if (!value) return;
    if (typeof onAdd === 'function') onAdd(value);
    setText('');
  }

  return (
    <form onSubmit={submit}>
      <input
        aria-label="add-item"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter item to add"
      />
      <button type="submit">Add</button>
    </form>
  );
}

export default AddForm;
