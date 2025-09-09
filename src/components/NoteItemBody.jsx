import React from 'react';
import { showFormattedDate } from '../utils';
import { Link } from 'react-router-dom';

function NoteItemBody({ title, createdAt, body, id }) {
  return (
    <div className="flex flex-col flex-grow">
      <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
        <Link to={`/notes/${id}`} className="hover:underline">{title}</Link>
      </h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{showFormattedDate(createdAt)}</p>
      <p className="text-base text-gray-700 dark:text-gray-300 overflow-hidden text-ellipsis line-clamp-3">
        {body}
      </p>
    </div>
  );
}

export default NoteItemBody;
