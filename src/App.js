import { useState, useEffect } from 'react';
import './App.css';

const App = () => {
  const [tasks, setTasks] = useState({
    todo: [],
    inProgress: [],
    done: []
  });
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [formData, setFormData] = useState({
    description: '',
    status: 'todo',
    image: ''
  });

  const initialTasks = {
    todo: [
      { id: 1, description: 'Lorem ipsum dolor sit amet, consectetur adipisci elit, sed eiusmod tempor incidunt ut labore et dolore magna aliqua.', image: '/avatars/avatar1.png' },
      { id: 2, description: 'Lorem ipsum dolor sit amet, consectetur adipisci elit, sed eiusmod tempor incidunt ut labore et dolore magna aliqua.', image: '/avatars/avatar2.png' },
      { id: 3, description: 'Lorem ipsum dolor sit amet, consectetur adipisci elit, sed eiusmod tempor incidunt ut labore et dolore magna aliqua.', image: '/avatars/avatar3.png' },
      { id: 4, description: 'Lorem ipsum dolor sit amet, consectetur adipisci elit, sed eiusmod tempor incidunt ut labore et dolore magna aliqua.', image: '/avatars/avatar4.png' },
      { id: 5, description: 'Lorem ipsum dolor sit amet, consectetur adipisci elit, sed eiusmod tempor incidunt ut labore et dolore magna aliqua.', image: '/avatars/avatar11.png' },
    ],
    inProgress: [
      { id: 6, description: 'Lorem ipsum dolor sit amet, consectetur adipisci elit, sed eiusmod tempor incidunt ut labore et dolore magna aliqua.', image: '/avatars/avatar5.png' },
      { id: 7, description: 'Lorem ipsum dolor sit amet, consectetur adipisci elit, sed eiusmod tempor incidunt ut labore et dolore magna aliqua.', image: '/avatars/avatar6.png' },
      { id: 8, description: 'Lorem ipsum dolor sit amet, consectetur adipisci elit, sed eiusmod tempor incidunt ut labore et dolore magna aliqua.', image: '/avatars/avatar7.png' },
      { id: 9, description: 'Lorem ipsum dolor sit amet, consectetur adipisci elit, sed eiusmod tempor incidunt ut labore et dolore magna aliqua.', image: '/avatars/avatar8.png' },
      { id: 10, description: 'Lorem ipsum dolor sit amet, consectetur adipisci elit, sed eiusmod tempor incidunt ut labore et dolore magna aliqua.', image: '/avatars/avatar2.png' },
    ],
    done: [
      { id: 11, description: 'Lorem ipsum dolor sit amet, consectetur adipisci elit, sed eiusmod tempor incidunt ut labore et dolore magna aliqua.', image: '/avatars/avatar9.png' },
      { id: 12, description: 'Lorem ipsum dolor sit amet, consectetur adipisci elit, sed eiusmod tempor incidunt ut labore et dolore magna aliqua.', image: '/avatars/avatar10.png' },
      { id: 13, description: 'Lorem ipsum dolor sit amet, consectetur adipisci elit, sed eiusmod tempor incidunt ut labore et dolore magna aliqua.', image: '/avatars/avatar11.png' },
      { id: 14, description: 'Lorem ipsum dolor sit amet, consectetur adipisci elit, sed eiusmod tempor incidunt ut labore et dolore magna aliqua.', image: '/avatars/avatar12.png' },
      { id: 15, description: 'Lorem ipsum dolor sit amet, consectetur adipisci elit, sed eiusmod tempor incidunt ut labore et dolore magna aliqua.', image: '/avatars/avatar2.png' },
    ]
  };

  useEffect(() => {
    const savedTasks = localStorage.getItem('taskMinderTasks');

    if (savedTasks) {
      const parsedTasks = JSON.parse(savedTasks);

      const isEmpty =
        parsedTasks.todo.length === 0 &&
        parsedTasks.inProgress.length === 0 &&
        parsedTasks.done.length === 0;

      if (isEmpty) {
        setTasks(initialTasks);
        localStorage.setItem('taskMinderTasks', JSON.stringify(initialTasks));
      } else {
        setTasks(parsedTasks);
      }
    } else {
      setTasks(initialTasks);
      localStorage.setItem('taskMinderTasks', JSON.stringify(initialTasks));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('taskMinderTasks', JSON.stringify(tasks));
  }, [tasks]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddTask = () => {
    if (formData.description.trim()) {
      const newTask = {
        id: Date.now(),
        description: formData.description,
        image: formData.image || '/avatars/default.png'
      };

      setTasks(prev => ({
        ...prev,
        [formData.status]: [...prev[formData.status], newTask]
      }));

      setFormData({ description: '', status: 'todo', image: '' });
      setShowModal(false);
    }
  };

  const handleEditTask = () => {
    if (formData.description.trim() && editingTask) {
      const updatedTask = {
        ...editingTask,
        description: formData.description,
        image: formData.image || editingTask.image
      };

      setTasks(prev => {
        const newTasks = { ...prev };
        newTasks[editingTask.column] = prev[editingTask.column].filter(task => task.id !== editingTask.id);

        newTasks[formData.status] = [...newTasks[formData.status], updatedTask];

        return newTasks;
      });

      setFormData({ description: '', status: 'todo', image: '' });
      setEditingTask(null);
      setShowModal(false);
    }
  };

  const handleDeleteTask = (column, taskId) => {
    setTasks(prev => ({
      ...prev,
      [column]: prev[column].filter(task => task.id !== taskId)
    }));
  };

  const openAddModal = () => {
    setEditingTask(null);
    setFormData({ description: '', status: 'todo', image: '' });
    setShowModal(true);
  };

  const openEditModal = (column, task) => {
    setEditingTask({ ...task, column });
    setFormData({
      description: task.description,
      status: column,
      image: task.image
    });
    setShowModal(true);
  };

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="logo">
          <img src="/icons/square.png" alt="Undo" className="icon square" />
          <span className="logo-text">TaskMinder.</span>
        </div>

        <nav className="nav-menu">
          <a href="#" className="nav-item">
            <img src="/icons/dashboard.png" alt="Undo" className="icon" />
            <span>Dashboard</span>
          </a>
          <a href="#" className="nav-item">
            <img src="/icons/projects.png" alt="Undo" className="icon" />
            <span>Projects</span>
          </a>
          <a href="#" className="nav-item active">
            <img src="/icons/task.png" alt="Undo" className="icon" />
            <span>Tasks</span>
          </a>
          <a href="#" className="nav-item">
            <img src="/icons/calendar.png" alt="Undo" className="icon" />
            <span>Calendar</span>
          </a>
        </nav>

        <button className="logout-btn">
          <img src="/icons/logout.png" alt="Undo" className="icon" />
          <span>Log out</span>
        </button>
      </aside>

      <main className="main-content">
        <header className="header">
          <div className="search-bar">
            <img src="/icons/search.png" alt="Search" className="search-icon" />
            <input type="text" placeholder="Search" />
          </div>
          <div className="header-actions">
            <button className="icon-btn notification-btn">
              <img src="/icons/bell.png" alt="Notifications" className="icon" />
              <span className="notification-dot"></span>
            </button>
            <div className="user-avatar">
              <img src="/avatars/user.png" alt="User" />
            </div>
          </div>
        </header>

        <div className="tasks-header">
          <h1>Tasks</h1>
          <div className="tasks-actions">
            <button className="icon-btn">
              <img src="/icons/undo.png" alt="Undo" className="icon" />
            </button>
            <button className="icon-btn">
              <img src="/icons/redo.png" alt="Redo" className="icon" />
            </button>
            <button className="icon-btn">
              <img src="/icons/group.png" alt="Download" className="icon" />
            </button>
            <button className="icon-btn">
              <img src="/icons/share.png" alt="Share" className="icon" />
            </button>
            <button className="new-task-btn" onClick={openAddModal}>
              <span>New task</span>
              <img src="/icons/plus.png" alt="Add" className="icon-white" />
            </button>
          </div>
        </div>

        <div className="kanban-board todo">
          <div className="kanban-column">
            <div className="column-header todo-header">
              <img src="/icons/square.png" alt="Undo" className="icon" />
              <h2>To do</h2>
            </div>
            <div className="tasks-list">
              {tasks.todo.map(task => (
                <div key={task.id} className="task-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div className="task-avatar">
                      <img src={task.image} alt="Avatar" />
                    </div>
                    <div className="task-actions">
                      <button onClick={() => openEditModal('todo', task)}>
                        <img src="/icons/edit.png" alt="Edit" className="action-icon" />
                      </button>
                      <button onClick={() => handleDeleteTask('todo', task.id)}>
                        <img src="/icons/delete.png" alt="Delete" className="action-icon" />
                      </button>
                    </div>
                  </div>
                  <div className="task-content">
                    <p>{task.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="kanban-column progress">
            <div className="column-header progress-header">
              <img src="/icons/timer.png" alt="Undo" className="icon" />
              <h2>In progress</h2>
            </div>
            <div className="tasks-list">
              {tasks.inProgress.map(task => (
                <div key={task.id} className="task-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div className="task-avatar">
                      <img src={task.image} alt="Avatar" />
                    </div>
                    <div className="task-actions">
                      <button onClick={() => openEditModal('inProgress', task)}>
                        <img src="/icons/edit.png" alt="Edit" className="action-icon" />
                      </button>
                      <button onClick={() => handleDeleteTask('inProgress', task.id)}>
                        <img src="/icons/delete.png" alt="Delete" className="action-icon" />
                      </button>
                    </div>
                  </div>
                  <div className="task-content">
                    <p>{task.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="kanban-column done">
            <div className="column-header done-header">
              <img src="/icons/done.png" alt="Undo" className="icon" />
              <h2>Done</h2>
            </div>
            <div className="tasks-list">
              {tasks.done.map(task => (
                <div key={task.id} className="task-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div className="task-avatar">
                      <img src={task.image} alt="Avatar" />
                    </div>
                    <div className="task-actions">
                      <button onClick={() => openEditModal('done', task)}>
                        <img src="/icons/edit.png" alt="Edit" className="action-icon" />
                      </button>
                      <button onClick={() => handleDeleteTask('done', task.id)}>
                        <img src="/icons/delete.png" alt="Delete" className="action-icon" />
                      </button>
                    </div>
                  </div>
                  <div className="task-content">
                    <p>{task.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h2>{editingTask ? 'Edit Task' : 'Add New Task'}</h2>

            <textarea
              placeholder="Task description"
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
              className="modal-textarea"
            />

            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="modal-file-input"
            />

            <div className="form-group">
              <label htmlFor="status">Status</label>
              <select
                id="status"
                value={formData.status}
                onChange={e => setFormData({ ...formData, status: e.target.value })}
                className="modal-select"
              >
                <option value="todo">To do</option>
                <option value="inProgress">In progress</option>
                <option value="done">Done</option>
              </select>
            </div>

            <div className="modal-actions">
              <button onClick={() => setShowModal(false)} className="btn-cancel">
                Cancel
              </button>
              <button
                onClick={editingTask ? handleEditTask : handleAddTask}
                className="btn-save"
              >
                {editingTask ? 'Save Changes' : 'Add Task'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;