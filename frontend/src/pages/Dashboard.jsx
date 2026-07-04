import { useState, useEffect } from 'react';
import { getTasks, createTask, updateTask, deleteTask } from '../api/taskApi';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';
import Alert from '../components/Alert';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [pageLoading, setPageLoading] = useState(true); // initial fetch
  const [pageError, setPageError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null); // null = create mode, task object = edit mode
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState('');

  const fetchTasks = async () => {
    try {
      setPageLoading(true);
      setPageError('');
      const data = await getTasks();
      setTasks(data.tasks);
    } catch (err) {
      setPageError(
        err.response?.data?.message || 'Failed to load tasks. Please try again.'
      );
    } finally {
      setPageLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Auto-dismiss success banners after a few seconds so they don't linger forever
  useEffect(() => {
    if (!successMessage) return;
    const timer = setTimeout(() => setSuccessMessage(''), 3000);
    return () => clearTimeout(timer);
  }, [successMessage]);

  const openCreateForm = () => {
    setEditingTask(null);
    setFormError('');
    setShowForm(true);
  };

  const openEditForm = (task) => {
    setEditingTask(task);
    setFormError('');
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingTask(null);
    setFormError('');
  };

  const handleFormSubmit = async (formData) => {
    setFormLoading(true);
    setFormError('');

    try {
      if (editingTask) {
        const data = await updateTask(editingTask._id, formData);
        setTasks((prev) =>
          prev.map((t) => (t._id === editingTask._id ? data.task : t))
        );
        setSuccessMessage('Task updated successfully');
      } else {
        const data = await createTask(formData);
        setTasks((prev) => [data.task, ...prev]);
        setSuccessMessage('Task created successfully');
      }
      closeForm();
    } catch (err) {
      const data = err.response?.data;
      const message = data?.errors?.length
        ? data.errors.map((e) => e.message).join(', ')
        : data?.message || 'Failed to save task. Please try again.';
      setFormError(message);
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async (taskId) => {
    const confirmed = window.confirm('Are you sure you want to delete this task?');
    if (!confirmed) return;

    try {
      await deleteTask(taskId);
      setTasks((prev) => prev.filter((t) => t._id !== taskId));
      setSuccessMessage('Task deleted successfully');
    } catch (err) {
      setPageError(
        err.response?.data?.message || 'Failed to delete task. Please try again.'
      );
    }
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>My Tasks</h1>
        <button className="btn btn-primary" onClick={openCreateForm}>
          + New Task
        </button>
      </div>

      <Alert type="success" message={successMessage} />
      <Alert type="error" message={pageError} />

      {pageLoading ? (
        <p className="page-loader">Loading tasks...</p>
      ) : tasks.length === 0 ? (
        <p className="empty-state">No tasks yet. Create your first one!</p>
      ) : (
        <div className="task-grid">
          {tasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              onEdit={openEditForm}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {showForm && (
        <TaskForm
          initialData={editingTask}
          onSubmit={handleFormSubmit}
          onCancel={closeForm}
          loading={formLoading}
          error={formError}
        />
      )}
    </div>
  );
};

export default Dashboard;