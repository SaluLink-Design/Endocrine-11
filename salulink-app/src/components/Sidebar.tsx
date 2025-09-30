import React from 'react';
import { 
  PlusIcon, 
  TrashIcon, 
  SunIcon, 
  UserIcon, 
  ArrowTopRightOnSquareIcon, 
  ArrowRightOnRectangleIcon 
} from '@heroicons/react/24/outline';

interface SidebarProps {
  onNewConversation: () => void;
  onClearConversations: () => void;
  onToggleTheme: () => void;
  onAccount: () => void;
  onUpdates: () => void;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  onNewConversation,
  onClearConversations,
  onToggleTheme,
  onAccount,
  onUpdates,
  onLogout
}) => {
  return (
    <div className="w-72 h-screen bg-gradient-to-b from-gray-200 to-gray-600 border-r border-gray-300 flex flex-col">
      {/* Header */}
      <div className="p-5">
        <button
          onClick={onNewConversation}
          className="w-full bg-black text-white rounded-xl px-4 py-2 flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors"
        >
          <PlusIcon className="w-5 h-5" />
          <span className="font-medium">New conversation</span>
        </button>
      </div>

      {/* Navigation Items */}
      <div className="flex-1 px-5 space-y-1">
        <button
          onClick={onClearConversations}
          className="w-full flex items-center gap-3 px-3 py-3 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <TrashIcon className="w-6 h-6" />
          <span className="text-sm">Clear conversations</span>
        </button>

        <button
          onClick={onToggleTheme}
          className="w-full flex items-center gap-3 px-3 py-3 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <SunIcon className="w-6 h-6" />
          <span className="text-sm">Light mode</span>
        </button>

        <button
          onClick={onAccount}
          className="w-full flex items-center gap-3 px-3 py-3 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <UserIcon className="w-6 h-6" />
          <span className="text-sm">My account</span>
        </button>

        <button
          onClick={onUpdates}
          className="w-full flex items-center gap-3 px-3 py-3 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowTopRightOnSquareIcon className="w-6 h-6" />
          <span className="text-sm">Updates & FAQ</span>
        </button>

        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-3 py-3 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowRightOnRectangleIcon className="w-6 h-6" />
          <span className="text-sm">Log out</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
