import { useState, useEffect } from 'react';

export const TaskDetail = ({
  task,
  onSaveTask,
  onDeleteTask,
  onClose,
}: any) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [listType, setListType] = useState('today');
  const [error, setError] = useState<any>(null);

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description || '');
      setListType(task.listType || 'today');
      setError(null);
    }
  }, [task]);

  if (!task) {
    return (
      <div className="task-detail-panel empty-detail" data-testid="task-detail-empty">
        <p className="no-task-selected-msg">Select a task to view details or edit</p>
      </div>
    );
  }

  const handleSave = () => {
    setError(null);

    const titleTrimmed = title.trim();
    if (!titleTrimmed) {
      setError('Title is required and cannot be empty.');
      return;
    }

    if (titleTrimmed.length > 120) {
      setError('Title cannot exceed 120 characters.');
      return;
    }

    if (description.length > 1000) {
      setError('Description cannot exceed 1000 characters.');
      return;
    }

    onSaveTask(task.id, titleTrimmed, description, listType);
    setError(null);
  };

  return (
    <div className="task-detail-panel" data-testid="task-detail">
      <div className="task-detail-header">
        <button className="back-btn" onClick={onClose} aria-label="Back to task list">
          ← Back
        </button>
        <span className="detail-pane-title">Task</span>
      </div>

      <div className="detail-form">
        {task.completed && (
          <div className="info-banner" style={{
            backgroundColor: '#e8f4fd',
            border: '1px solid #b3e5fc',
            color: '#0288d1',
            padding: '10px 12px',
            borderRadius: 'var(--radius-md)',
            fontSize: '13px',
            fontWeight: 500,
          }}>
            ℹ️ This task is marked as completed and cannot be edited.
          </div>
        )}

        {error && <div className="error-banner" role="alert">{error}</div>}

        <div className="form-group">
          <label htmlFor="detail-title-input" className="form-label">Title</label>
          <input
            id="detail-title-input"
            type="text"
            className={`detail-title-input ${error && !title.trim() ? 'input-error' : ''}`}
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (error) setError(null);
            }}
            placeholder="Task Title"
            maxLength={130}
            disabled={task.completed}
          />
        </div>

        <div className="form-group">
          <label htmlFor="detail-desc-input" className="form-label">Description</label>
          <textarea
            id="detail-desc-input"
            className="detail-desc-input"
            value={description}
            onChange={(e) => {
              setDescription(e.target.value);
              if (error) setError(null);
            }}
            placeholder="Description"
            maxLength={1050}
            rows={8}
            disabled={task.completed}
          />
        </div>

        <div className="form-row">
          <div className="form-group half-width">
            <label htmlFor="detail-list-select" className="form-label">List Category</label>
            <select
              id="detail-list-select"
              className="detail-select"
              value={listType}
              onChange={(e) => setListType(e.target.value)}
              disabled={task.completed}
            >
              <option value="today">Today</option>
              <option value="upcoming">Upcoming</option>
              <option value="calendar">Calendar</option>
              <option value="sticky">Sticky Wall</option>
            </select>
          </div>
        </div>
      </div>

      <div className="detail-footer">
        <button
          className="btn-delete"
          onClick={() => onDeleteTask(task.id)}
          type="button"
        >
          Delete
        </button>
        <button
          className="btn-save"
          onClick={handleSave}
          type="button"
          disabled={task.completed}
        >
          Save Changes
        </button>
      </div>
    </div>
  );
};
