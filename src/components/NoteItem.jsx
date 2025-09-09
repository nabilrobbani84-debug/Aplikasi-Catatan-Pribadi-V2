import React from 'react';
import { Link } from 'react-router-dom';
import NoteItemAction from './NoteItemAction';
import { showFormattedDate } from '../utils';

function NoteItem({ id, title, body, createdAt, archived, onDelete, onArchive, onUnarchive }) {
  return (
    <div className="note-item">
      <h3 className="note-item-title">{title}</h3>
      <p className="note-item-date">{showFormattedDate(createdAt)}</p>
      <p className="note-item-body">{body}</p>
      <NoteItemAction
        id={id}
        archived={archived}
        onDelete={onDelete}
        onArchive={onArchive}
        onUnarchive={onUnarchive}
      />
    </div>
  );
}

export default NoteItem;