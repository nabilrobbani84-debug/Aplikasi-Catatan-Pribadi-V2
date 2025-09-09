import React from 'react';

function DeleteButton({ id, onDelete }) {
  return (
    <button
      className="px-4 py-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors duration-200 shadow-md"
      onClick={() => onDelete(id)}
    >
      Hapus
    </button>
  );
}

export default DeleteButton;
