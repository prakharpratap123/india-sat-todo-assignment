import { useState, useRef, useEffect } from 'react';

export const TaskList = ({
  title,
  tasks,
  selectedTaskId,
  onSelectTask,
  onToggleComplete,
  onAddTask,
}: any) => {
  const [isAdding, setIsAdding] = useState<boolean>(false);
  const [newTitle, setNewTitle] = useState<string>('');
  const [error, setError] = useState<any>(null);
  const inputRef = useRef<any>(null);

  useEffect(() => {
    if (isAdding && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isAdding]);

  const handleSubmit = (e: any) => {
    e.preventDefault();
    setError(null);

    const titleTrimmed = newTitle.trim();
    if (!titleTrimmed) {
      setError('Task title cannot be empty.');
      return;
    }

    if (titleTrimmed.length > 120) {
      setError('Task title cannot exceed 120 characters.');
      return;
    }

    onAddTask(titleTrimmed);
    setNewTitle('');
    setIsAdding(false);
    setError(null);
  };

  const handleCancel = () => {
    setNewTitle('');
    setIsAdding(false);
    setError(null);
  };

  return (
    <div className="task-list-panel" data-testid="task-list">
      <h1 className="task-list-title">{title}</h1>

      <div className="add-task-container">
        {isAdding ? (
          <form onSubmit={handleSubmit} className="add-task-form">
            <input
              ref={inputRef}
              type="text"
              className={`add-task-input-field ${error ? 'input-error' : ''}`}
              placeholder="Please enter task title"
              value={newTitle}
              onChange={(e) => {
                setNewTitle(e.target.value);
                if (error) setError(null);
              }}
              maxLength={130}
            />
            {error && <span className="error-message">{error}</span>}
            <div className="add-task-actions">
              <button type="submit" className="btn btn-save-inline">Add Task</button>
              <button type="button" onClick={handleCancel} className="btn btn-cancel-inline">Cancel</button>
            </div>
          </form>
        ) : (
          <button className="add-task-btn" onClick={() => setIsAdding(true)}>
            <span className="plus-icon">+</span> Add a new task
          </button>
        )}
      </div>

      <div className="tasks-container">
        {tasks.length === 0 ? (
          <div className="no-tasks-placeholder">
            <div className="empty-icon">📂</div>
            <p>No tasks in this list.</p>
          </div>
        ) : (
          <ul className="tasks-list-element">
            {tasks.map((task: any) => {
              const isSelected = selectedTaskId === task.id;
              return (
                <li
                  key={task.id}
                  className={`task-item ${isSelected ? 'selected' : ''} ${task.completed ? 'completed' : ''}`}
                  onClick={() => onSelectTask(task.id)}
                >
                  <div className="task-item-left">
                    <input
                      type="checkbox"
                      id={`checkbox-${task.id}`}
                      checked={task.completed}
                      onChange={() => onToggleComplete(task.id)}
                      onClick={(e) => e.stopPropagation()}
                      className="task-checkbox"
                      aria-label={`Mark "${task.title}" as ${task.completed ? 'undone' : 'done'}`}
                    />
                    <span className="task-label-text">
                      {task.title}
                    </span>
                  </div>
                  <span className="task-item-chevron">›</span>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
};
