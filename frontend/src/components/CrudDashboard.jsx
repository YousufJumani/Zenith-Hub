import React, { useState, useEffect } from 'react';

export default function CrudDashboard({ token, backendUrl }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Form fields for creating task
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [formSubmitting, setFormSubmitting] = useState(false);
  
  // Track action loadings (e.g. "deleting-id", "completing-id", "updating-id")
  const [actionLoading, setActionLoading] = useState({});
  
  // Track edit mode
  const [editTaskId, setEditTaskId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDesc, setEditDesc] = useState('');

  const fetchTasks = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${backendUrl}/api/tasks`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (!response.ok) {
        throw new Error('Failed to retrieve your task workspace.');
      }
      const data = await response.json();
      setTasks(data);
    } catch (err) {
      setError(err.message || 'Error occurred while loading tasks.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [token]);

  // Create Task
  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    setFormSubmitting(true);
    setError(null);
    
    try {
      // Intentional delay to give high fidelity tactile feel
      await new Promise(resolve => setTimeout(resolve, 600));

      const response = await fetch(`${backendUrl}/api/tasks`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          title: newTitle,
          description: newDesc,
          completed: false
        })
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to create new item.');
      }

      const createdTask = await response.json();
      setTasks(prev => [createdTask, ...prev]);
      setNewTitle('');
      setNewDesc('');
    } catch (err) {
      setError(err.message);
    } finally {
      setFormSubmitting(false);
    }
  };

  // Toggle Completed Status
  const handleToggleComplete = async (task) => {
    const taskId = task.id;
    setActionLoading(prev => ({ ...prev, [taskId]: 'toggle' }));
    
    try {
      await new Promise(resolve => setTimeout(resolve, 400));
      
      const response = await fetch(`${backendUrl}/api/tasks/${taskId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          completed: !task.completed
        })
      });

      if (!response.ok) {
        throw new Error('Could not update status.');
      }

      const updated = await response.json();
      setTasks(prev => prev.map(t => t.id === taskId ? updated : t));
    } catch (err) {
      setError(err.message);
    } finally {
      setActionLoading(prev => ({ ...prev, [taskId]: null }));
    }
  };

  // Delete Task
  const handleDeleteTask = async (taskId) => {
    setActionLoading(prev => ({ ...prev, [taskId]: 'delete' }));
    
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const response = await fetch(`${backendUrl}/api/tasks/${taskId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) {
        throw new Error('Could not delete item.');
      }

      setTasks(prev => prev.filter(t => t.id !== taskId));
    } catch (err) {
      setError(err.message);
    } finally {
      setActionLoading(prev => ({ ...prev, [taskId]: null }));
    }
  };

  // Start Edit Mode
  const startEdit = (task) => {
    setEditTaskId(task.id);
    setEditTitle(task.title);
    setEditDesc(task.description || '');
  };

  // Cancel Edit
  const cancelEdit = () => {
    setEditTaskId(null);
    setEditTitle('');
    setEditDesc('');
  };

  // Save Edit
  const handleSaveEdit = async (taskId) => {
    if (!editTitle.trim()) return;
    setActionLoading(prev => ({ ...prev, [taskId]: 'edit' }));

    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const response = await fetch(`${backendUrl}/api/tasks/${taskId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          title: editTitle,
          description: editDesc
        })
      });

      if (!response.ok) {
        throw new Error('Could not update details.');
      }

      const updated = await response.json();
      setTasks(prev => prev.map(t => t.id === taskId ? updated : t));
      cancelEdit();
    } catch (err) {
      setError(err.message);
    } finally {
      setActionLoading(prev => ({ ...prev, [taskId]: null }));
    }
  };

  return (
    <div className="dashboard-layout animate-fade-in">
      {/* Creation form */}
      <div className="glass-card crud-form-card">
        <h3>Create Project Task</h3>
        <form onSubmit={handleCreateTask} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="form-group">
            <label htmlFor="task-title">Task Title</label>
            <input
              id="task-title"
              type="text"
              className="form-input"
              placeholder="e.g. Deploy production bundle"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              disabled={formSubmitting}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="task-desc">Description (Optional)</label>
            <textarea
              id="task-desc"
              className="form-textarea"
              placeholder="Detailed objectives..."
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              disabled={formSubmitting}
            />
          </div>
          <button type="submit" className="form-submit-btn" disabled={formSubmitting || !newTitle.trim()}>
            {formSubmitting ? (
              <>
                <div className="spinner" style={{ width: '18px', height: '18px', borderWidth: '2px' }}></div>
                <span>Creating task...</span>
              </>
            ) : (
              <span>➕ Add to Workspace</span>
            )}
          </button>
        </form>
      </div>

      {/* Workspace Display */}
      <div className="tasks-workspace">
        <div className="dashboard-header">
          <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Workspace Tasks</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Manage your project deliverables in real time.
            </p>
          </div>
          <button className="navbar-btn btn-outline" onClick={fetchTasks} disabled={loading}>
            🔄 Refresh List
          </button>
        </div>

        {error && (
          <div className="alert-box alert-danger">
            <span>⚠️</span>
            <div>{error}</div>
          </div>
        )}

        {loading ? (
          <div className="tasks-list-container">
            {[1, 2, 3].map(i => (
              <div key={i} className="glass-card task-card">
                <div style={{ flexGrow: 1 }}>
                  <div className="skeleton-pulse" style={{ width: '40%', height: '20px', marginBottom: '8px' }}></div>
                  <div className="skeleton-pulse" style={{ width: '70%', height: '14px' }}></div>
                </div>
              </div>
            ))}
          </div>
        ) : tasks.length === 0 ? (
          <div className="glass-card empty-state">
            <span className="empty-state-icon">📝</span>
            <p>Your task list is empty. Create a task on the left panel to begin.</p>
          </div>
        ) : (
          <div className="tasks-list-container">
            {tasks.map(task => {
              const isLoading = actionLoading[task.id];
              const isEditing = editTaskId === task.id;

              return (
                <div 
                  key={task.id} 
                  className={`glass-card task-card ${task.completed ? 'completed' : 'pending'}`}
                >
                  {isEditing ? (
                    <div className="edit-mode-wrapper">
                      <div className="form-group">
                        <label>Edit Title</label>
                        <input
                          type="text"
                          className="form-input"
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                        />
                      </div>
                      <div className="form-group">
                        <label>Edit Description</label>
                        <textarea
                          className="form-textarea"
                          value={editDesc}
                          onChange={(e) => setEditDesc(e.target.value)}
                        />
                      </div>
                      <div className="edit-actions-row">
                        <button 
                          className="navbar-btn btn-outline btn-small" 
                          onClick={cancelEdit}
                          disabled={isLoading}
                        >
                          Cancel
                        </button>
                        <button 
                          className="navbar-btn btn-small"
                          onClick={() => handleSaveEdit(task.id)}
                          disabled={isLoading || !editTitle.trim()}
                        >
                          {isLoading === 'edit' ? 'Saving...' : 'Save Changes'}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="task-info">
                        <div className="task-title-row">
                          <h4 className="task-title">{task.title}</h4>
                          <span className={`task-badge ${task.completed ? 'badge-success' : 'badge-pending'}`}>
                            {task.completed ? 'Completed' : 'Pending'}
                          </span>
                        </div>
                        {task.description && <p className="task-desc">{task.description}</p>}
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '8px' }}>
                          Created: {new Date(task.createdAt).toLocaleString()}
                        </div>
                      </div>

                      <div className="task-actions">
                        <button 
                          className="action-btn btn-complete"
                          title={task.completed ? "Mark as Pending" : "Mark as Completed"}
                          onClick={() => handleToggleComplete(task)}
                          disabled={isLoading}
                        >
                          {isLoading === 'toggle' ? (
                            <div className="spinner" style={{ width: '16px', height: '16px', borderWidth: '2px' }}></div>
                          ) : (
                            task.completed ? '🔄' : '✓'
                          )}
                        </button>
                        
                        <button 
                          className="action-btn btn-edit"
                          title="Edit Task"
                          onClick={() => startEdit(task)}
                          disabled={isLoading}
                        >
                          ✏️
                        </button>

                        <button 
                          className="action-btn btn-delete"
                          title="Delete Task"
                          onClick={() => handleDeleteTask(task.id)}
                          disabled={isLoading}
                        >
                          {isLoading === 'delete' ? (
                            <div className="spinner" style={{ width: '16px', height: '16px', borderWidth: '2px' }}></div>
                          ) : (
                            '🗑'
                          )}
                        </button>
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
