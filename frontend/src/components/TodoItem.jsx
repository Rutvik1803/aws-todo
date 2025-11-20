import { useState } from 'react';
import {
  Pencil,
  Trash2,
  Check,
  X,
  Clock,
  Activity,
  CheckCircle2,
} from 'lucide-react';
import { cn } from '../lib/utils';

const statusConfig = {
  pending: {
    label: 'Pending',
    icon: Clock,
    bg: 'bg-gray-100',
    text: 'text-gray-700',
    badge: 'bg-gray-100 text-gray-700',
  },
  'in-progress': {
    label: 'In Progress',
    icon: Activity,
    bg: 'bg-gray-100',
    text: 'text-gray-700',
    badge: 'bg-gray-100 text-gray-700',
  },
  completed: {
    label: 'Completed',
    icon: CheckCircle2,
    bg: 'bg-gray-100',
    text: 'text-gray-700',
    badge: 'bg-gray-100 text-gray-700',
  },
};

export default function TodoItem({ task, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    title: task.title,
    description: task.description,
    status: task.status,
  });

  const handleUpdate = async () => {
    await onUpdate(task.taskId, editData);
    setIsEditing(false);
  };

  const handleStatusChange = async (newStatus) => {
    await onUpdate(task.taskId, { ...task, status: newStatus });
  };

  const handleCancel = () => {
    setEditData({
      title: task.title,
      description: task.description,
      status: task.status,
    });
    setIsEditing(false);
  };

  const StatusIcon = statusConfig[task.status]?.icon || Clock;
  const statusStyle = statusConfig[task.status] || statusConfig.pending;

  if (isEditing) {
    return (
      <div className="bg-white rounded-lg p-6 border border-gray-200">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Title
            </label>
            <input
              type="text"
              value={editData.title}
              onChange={(e) =>
                setEditData({ ...editData, title: e.target.value })
              }
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-black focus:ring-2 focus:ring-gray-200 outline-none transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              value={editData.description}
              onChange={(e) =>
                setEditData({ ...editData, description: e.target.value })
              }
              rows={2}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-black focus:ring-2 focus:ring-gray-200 outline-none transition-all resize-none"
            />
          </div>

          <div className="flex gap-2 pt-2">
            <button
              onClick={handleUpdate}
              className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-all"
            >
              <Check className="w-4 h-4" />
              Save
            </button>
            <button
              onClick={handleCancel}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
            >
              <X className="w-4 h-4" />
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group bg-white rounded-lg p-6 border border-gray-200 hover:shadow-md transition-all">
      <div className="flex items-start gap-4">
        {/* Status Icon */}
        <div
          className={cn(
            'w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0',
            statusStyle.bg
          )}
        >
          <StatusIcon className={cn('w-6 h-6', statusStyle.text)} />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-4 mb-2">
            <h3
              className={cn(
                'text-lg font-semibold text-black',
                task.status === 'completed' && 'line-through text-gray-500'
              )}
            >
              {task.title}
            </h3>

            {/* Actions */}
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={() => setIsEditing(true)}
                className="p-2 hover:bg-gray-100 text-gray-600 rounded-lg transition-colors"
                title="Edit task"
              >
                <Pencil className="w-4 h-4" />
              </button>
              <button
                onClick={() => onDelete(task.taskId)}
                className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition-colors"
                title="Delete task"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {task.description && (
            <p className="text-gray-600 mb-3 line-clamp-2">
              {task.description}
            </p>
          )}

          <div className="flex items-center gap-3 text-sm">
            {/* Inline Status Dropdown */}
            <select
              value={task.status}
              onChange={(e) => handleStatusChange(e.target.value)}
              className={cn(
                'px-3 py-1 rounded-lg font-medium border-0 cursor-pointer focus:ring-2 focus:ring-gray-300 outline-none',
                statusStyle.badge
              )}
            >
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
            <span className="text-gray-400">
              {new Date(task.updatedAt).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
