

export const Sidebar = ({
  activeTab,
  setActiveTab,
  search,
  setSearch,
  taskCounts,
  isOpen,
  onClose,
  isDarkMode,
  toggleTheme,
  onSignOut,
}: any) => {
  const tabs: any[] = [
    { id: 'upcoming', label: 'Upcoming', icon: '↗️' },
    { id: 'today', label: 'Today', icon: '📅' },
    { id: 'calendar', label: 'Calendar', icon: '📆' },
    { id: 'sticky', label: 'Sticky Wall', icon: '📝' },
  ];

  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`} data-testid="sidebar">
      <div className="sidebar-header">
        <h2 className="sidebar-title">Menu</h2>
        <button className="sidebar-close-btn" onClick={onClose} aria-label="Close sidebar">
          ✕
        </button>
      </div>

      <div className="search-container">
        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
          aria-label="Search tasks"
        />
      </div>

      <nav className="sidebar-nav">
        <div className="sidebar-section-title">TASKS</div>
        <ul className="sidebar-list">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <li key={tab.id}>
                <button
                  className={`sidebar-tab-btn ${isActive ? 'active' : ''}`}
                  onClick={() => {
                    setActiveTab(tab.id);
                    onClose();
                  }}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span className="tab-icon">{tab.icon}</span>
                  <span className="tab-label">{tab.label}</span>
                  {taskCounts[tab.id] > 0 && (
                    <span className="tab-count">{taskCounts[tab.id]}</span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="sidebar-footer">

        <button className="sidebar-footer-btn" onClick={toggleTheme} aria-label="Toggle Theme">
          <span className="footer-icon">{isDarkMode ? '☀️' : '🌙'}</span>
          <span>{isDarkMode ? 'Light Theme Settings' : 'Dark Theme Settings'}</span>
        </button>
        <button className="sidebar-footer-btn" onClick={onSignOut}>
          <span className="footer-icon">{'[->'}</span>
          <span>Sign out</span>
        </button>
      </div>
    </aside>
  );
};
