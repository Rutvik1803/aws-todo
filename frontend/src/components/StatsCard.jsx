import { ListTodo, Clock, Activity, CheckCircle2 } from 'lucide-react';

export default function StatsCard({ title, value, icon: Icon }) {
  return (
    <div className="bg-white rounded-lg p-6 border border-gray-200 hover:shadow-md transition-all">
      <div className="flex items-center justify-between mb-4">
        <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center">
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
      <div>
        <p className="text-sm text-gray-500 mb-1">{title}</p>
        <p className="text-3xl font-bold text-black">{value}</p>
      </div>
    </div>
  );
}
