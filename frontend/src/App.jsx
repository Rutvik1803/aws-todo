import { useState, useEffect } from 'react';
import {
  Plus,
  Cloud,
  Database,
  Code,
  ListTodo,
  Clock,
  Activity,
  CheckCircle2,
} from 'lucide-react';
import { Toaster, toast } from 'react-hot-toast';
import TodoList from './components/TodoList';
import TodoForm from './components/TodoForm';
import Header from './components/Header';
import StatsCard from './components/StatsCard';
import { getTasks, createTask, updateTask, deleteTask } from './services/api';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [applicationStatus, setApplicationStatus] = useState('Down');

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getTasks();
      setTasks(data.tasks || []);
      setApplicationStatus('Live');
    } catch (err) {
      setError(err.message);
      setApplicationStatus('Down');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (taskData) => {
    try {
      const newTask = await createTask(taskData);
      setTasks([newTask.task, ...tasks]);
      setShowForm(false);
      toast.success('Task created successfully!');
    } catch (err) {
      setError(err.message);
      toast.error('Failed to create task');
    }
  };

  const handleUpdateTask = async (taskId, updates) => {
    try {
      const updated = await updateTask(taskId, updates);
      setTasks(
        tasks.map((task) => (task.taskId === taskId ? updated.task : task))
      );
      toast.success('Task updated successfully!');
    } catch (err) {
      setError(err.message);
      toast.error('Failed to update task');
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      await deleteTask(taskId);
      setTasks(tasks.filter((task) => task.taskId !== taskId));
      toast.success('Task deleted successfully!');
    } catch (err) {
      setError(err.message);
      toast.error('Failed to delete task');
    }
  };

  const stats = {
    total: tasks.length,
    pending: tasks.filter((t) => t.status === 'pending').length,
    inProgress: tasks.filter((t) => t.status === 'in-progress').length,
    completed: tasks.filter((t) => t.status === 'completed').length,
  };

  return (
    <div className="min-h-screen bg-white">
      <Toaster position="top-right" />
      <Header applicationStatus={applicationStatus} />

      {/* Hero Section */}
      <div className="bg-black text-white pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-4">AWS Serverless Todo App</h1>
            <p className="text-lg text-gray-400 mb-8">
              Built with Lambda, API Gateway, and DynamoDB - A modern serverless
              architecture
            </p>

            {/* Tech Stack Badges */}
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <div className="flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/20 rounded-lg">
                <Cloud className="w-4 h-4" />
                <span className="text-sm">AWS Lambda</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/20 rounded-lg">
                <Database className="w-4 h-4" />
                <span className="text-sm">DynamoDB</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/20 rounded-lg">
                <Code className="w-4 h-4" />
                <span className="text-sm">API Gateway</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-[hsl(214.3,31.8%,91.4%)] py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <StatsCard
                title="Total Tasks"
                value={stats.total}
                icon={ListTodo}
              />
              <StatsCard title="Pending" value={stats.pending} icon={Clock} />
              <StatsCard
                title="In Progress"
                value={stats.inProgress}
                icon={Activity}
              />
              <StatsCard
                title="Completed"
                value={stats.completed}
                icon={CheckCircle2}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Add Task Button */}
          <div className="mb-6">
            <button
              onClick={() => setShowForm(!showForm)}
              className="w-full md:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-all"
            >
              <Plus className="w-5 h-5" />
              <span className="font-medium">
                {showForm ? 'Cancel' : 'Create New Task'}
              </span>
            </button>
          </div>

          {/* Task Form */}
          {showForm && (
            <div className="mb-6">
              <TodoForm
                onSubmit={handleCreateTask}
                onCancel={() => setShowForm(false)}
              />
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg">
              <p className="font-medium">Error: {error}</p>
            </div>
          )}

          {/* Task List */}
          <TodoList
            tasks={tasks}
            loading={loading}
            onUpdate={handleUpdateTask}
            onDelete={handleDeleteTask}
          />
        </div>
      </div>

      {/* Footer */}
      <footer className="py-8 text-center text-sm text-gray-500 border-t border-gray-200">
        <p>Built with AWS Serverless Architecture</p>
        <p className="mt-2">Lambda • API Gateway • DynamoDB • CloudWatch</p>
      </footer>
    </div>
  );
}

export default App;
