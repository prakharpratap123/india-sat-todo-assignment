import { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { TaskList } from './components/TaskList';
import { TaskDetail } from './components/TaskDetail';
import useLocalStorage from './hooks/useLocalStorage';
import { ConfirmationModal } from './components/ConfirmationModal';
import { Toast } from './components/Toast';
import { DEFAULT_TASKS } from './constant';




const App = () => {
  const [tasks, setTasks] = useLocalStorage('todo.items.v1', DEFAULT_TASKS);
  const [activeTab, setActiveTab] = useLocalStorage('todo.activeTab.v1', 'today');
  const [search, setSearch] = useState('');
  const [selectedTaskId, setSelectedTaskId] = useLocalStorage('todo.selectedTask.v1', null);

  // Responsive
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [mobileActivePane, setMobileActivePane] = useLocalStorage('todo.mobilePane.v1', 'list');

  // Theme Setiings
  const [isDarkMode, setIsDarkMode] = useLocalStorage('todo.theme.v1', false);

  useEffect(() => {
    if (isDarkMode) {
      document.body.setAttribute('data-theme', 'dark');
    } else {
      document.body.removeAttribute('data-theme');
    }
  }, [isDarkMode]);

  // Confirmationation Modals
  const [isSaveModalOpen, setIsSaveModalOpen] = useState(false);
  const [pendingSave, setPendingSave] = useState<any>(null);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<any>(null);

  const [isSignoutModalOpen, setIsSignoutModalOpen] = useState(false);

  // Toasts
  const [toast, setToast] = useState<any>(null);


  const getTaskCounts = () => {
    const counts: any = {
      today: 0,
      upcoming: 0,
      calendar: 0,
      sticky: 0,
    };
    tasks.forEach((task: any) => {
      if (!task.completed) {
        counts[task.listType] = (counts[task.listType] || 0) + 1;
      }
    });
    return counts;
  };

  // Add a task
  const handleAddTask = (title: string) => {
    const newTask = {
      id: `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      title,
      description: '',
      completed: false,
      createdAt: Date.now(),
      listType: activeTab,
    };

    setTasks((prevTasks: any) => [newTask, ...prevTasks]);
    setSelectedTaskId(newTask.id);

    // For mobile direct detail view for newly added item
    setMobileActivePane('detail');
  };


  const handleSaveTask = (
    id: string,
    updatedTitle: string,
    updatedDesc: string,
    updatedListType: string
  ) => {
    setPendingSave({
      id,
      title: updatedTitle,
      description: updatedDesc,
      listType: updatedListType,
    });
    setIsSaveModalOpen(true);
  };

  const confirmSaveTask = () => {
    if (pendingSave) {
      const { id, title, description, listType } = pendingSave;
      setTasks((prevTasks: any) =>
        prevTasks.map((t: any) =>
          t.id === id
            ? {
              ...t,
              title,
              description,
              listType,
            }
            : t
        )
      );
      setToast({ message: 'Changes saved successfully!', type: 'success' });
    }
    setIsSaveModalOpen(false);
    setPendingSave(null);
  };


  const handleDeleteTask = (id: string) => {
    setPendingDeleteId(id);
    setIsDeleteModalOpen(true);
  };

  const confirmDeleteTask = () => {
    if (pendingDeleteId) {
      setTasks((prevTasks: any) => prevTasks.filter((t: any) => t.id !== pendingDeleteId));
      if (selectedTaskId === pendingDeleteId) {
        setSelectedTaskId(null);
      }
      setToast({ message: 'Task deleted successfully!', type: 'success' });
      setMobileActivePane('list');
    }
    setIsDeleteModalOpen(false);
    setPendingDeleteId(null);
  };


  const handleToggleComplete = (id: string) => {
    setTasks((prevTasks: any) =>
      prevTasks.map((t: any) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };


  const handleSelectTask = (id: string) => {
    setSelectedTaskId(id);
    setMobileActivePane('detail');
  };


  const isSearching = search.trim().length > 0;
  const filteredTasks = tasks
    .filter((task: any) => {
      if (isSearching) {
        return task.title.toLowerCase().includes(search.toLowerCase());
      }
      return task.listType === activeTab;
    })
    .sort((a: any, b: any) => b.createdAt - a.createdAt);

  const selectedTask = tasks.find((t: any) => t.id === selectedTaskId) || null;


  const getHeaderTitle = () => {
    if (isSearching) return 'Search Results';
    switch (activeTab) {
      case 'today':
        return 'Today';
      case 'upcoming':
        return 'Upcoming';
      case 'calendar':
        return 'Calendar';
      case 'sticky':
        return 'Sticky Wall';
      default:
        return 'Tasks';
    }
  };

  return (
    <div className="app-container">
      {/* Mobile Header */}
      <header className="mobile-header">
        <button
          className="hamburger-btn"
          onClick={() => setIsSidebarOpen(true)}
          aria-label="Open menu"
        >
          ☰
        </button>
        <span className="mobile-header-title">{getHeaderTitle()}</span>
        <div style={{ width: 24 }}></div> {/* spacer to center title */}
      </header>

      {/* Sidebar Modal */}
      {isSidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setIsSidebarOpen(false)}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            backgroundColor: 'rgba(0,0,0,0.4)',
            zIndex: 199,
          }}
        />
      )}

      {/* Web View Left Column (Sidebar) */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={(tab: any) => {
          setActiveTab(tab);
          setSearch('');
        }}
        search={search}
        setSearch={setSearch}
        taskCounts={getTaskCounts()}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        isDarkMode={isDarkMode}
        toggleTheme={() => setIsDarkMode(!isDarkMode)}
        onSignOut={() => setIsSignoutModalOpen(true)}
      />

      {/* Web View Center Column (Task List) */}
      <div
        className="middle-pane"
        style={{
          display:
            window.innerWidth <= 768 && mobileActivePane === 'detail'
              ? 'none'
              : 'block',
          height: '100%',
          overflow: 'hidden',
        }}
      >
        <TaskList
          title={getHeaderTitle()}
          tasks={filteredTasks}
          selectedTaskId={selectedTaskId}
          onSelectTask={handleSelectTask}
          onToggleComplete={handleToggleComplete}
          onAddTask={handleAddTask}
        />
      </div>

      {/* Web View Right Column (Task Details) */}
      <div
        className="right-pane"
        style={{
          display:
            window.innerWidth <= 768 && mobileActivePane === 'list'
              ? 'none'
              : 'block',
          height: '100%',
          overflow: 'hidden',
        }}
      >
        <TaskDetail
          task={selectedTask}
          onSaveTask={handleSaveTask}
          onDeleteTask={handleDeleteTask}
          onClose={() => setMobileActivePane('list')}
        />
      </div>

      {/* Toast*/}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Confirmation Modals for edit, delete and theme change */}
      <ConfirmationModal
        isOpen={isSaveModalOpen}
        title="Save Changes"
        message="Are you sure you want to save changes to this task?"
        confirmLabel="Save"
        cancelLabel="Cancel"
        onConfirm={confirmSaveTask}
        onCancel={() => {
          setIsSaveModalOpen(false);
          setPendingSave(null);
        }}
        confirmVariant="primary"
      />

      <ConfirmationModal
        isOpen={isDeleteModalOpen}
        title="Delete Task"
        message="Are you sure you want to delete this task? This action cannot be undone."
        confirmLabel="Delete"
        cancelLabel="Cancel"
        onConfirm={confirmDeleteTask}
        onCancel={() => {
          setIsDeleteModalOpen(false);
          setPendingDeleteId(null);
        }}
        confirmVariant="danger"
      />

      <ConfirmationModal
        isOpen={isSignoutModalOpen}
        title="Sign Out"
        message="Are you sure you want to sign out?"
        confirmLabel="Sign Out"
        cancelLabel="Cancel"
        onConfirm={() => setIsSignoutModalOpen(false)}
        onCancel={() => setIsSignoutModalOpen(false)}
        confirmVariant="danger"
      />
    </div>
  );
}

export default App;
