import { Cloud } from 'lucide-react';

export default function Header({ applicationStatus }) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black text-white border-b border-gray-800">
      <div className="container mx-auto px-4 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
              <Cloud className="w-6 h-6 text-black" />
            </div>
            <div>
              <h1 className="text-lg font-bold">Todo App</h1>
              <p className="text-xs text-gray-400">Serverless Architecture</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div
              className={`w-2 h-2 ${
                applicationStatus === 'Live'
                  ? 'bg-green-500/20 text-green-400'
                  : 'bg-red-500/20 text-red-400'
              } rounded-full animate-pulse`}
            ></div>
            {applicationStatus}
          </div>
        </div>
      </div>
    </header>
  );
}
