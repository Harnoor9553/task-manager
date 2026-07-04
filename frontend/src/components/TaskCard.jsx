import { useAuth } from '../hooks/useAuth';

const STATUS_LABELS = {
  pending: 'Pending',
  'in-progress': 'In Progress',
  completed: 'Completed',
};

const TaskCard = ({ task, onEdit, onDelete }) => {
  const { user } = useAuth();

  // createdBy may be a populated object or a raw ObjectId string depending on the query -
  // our backend currently returns it as a raw string, so we compare directly.
  const isOwner = task.createdBy === user?.id;
  const isAdmin = user?.role === 'admin';

  const canEdit = isOwner; // backend rule: only the owner can edit, admins do not bypass this
  const canDelete = isOwner || isAdmin;

  return (
    <div className="task-card">
      <div className="task-card-header">
        <h3>{task.title}</h3>
        <span className={`status-badge status-${task.status}`}>
          {STATUS_LABELS[task.status] || task.status}
        </span>
      </div>

      {task.description && <p className="task-description">{task.description}</p>}

      <div className="task-card-footer">
        <span className="task-date">
          Created {new Date(task.createdAt).toLocaleDateString()}
        </span>

        <div className="task-actions">
          {canEdit && (
            <button className="btn btn-small" onClick={() => onEdit(task)}>
              Edit
            </button>
          )}
          {canDelete && (
            <button
              className="btn btn-small btn-danger"
              onClick={() => onDelete(task._id)}
            >
              Delete
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskCard;