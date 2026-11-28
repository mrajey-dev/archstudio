import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, CheckCheck, Clock, ExternalLink } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const NotificationDropdown: React.FC = () => {
  const navigate = useNavigate();
  const { notifications, markNotificationAsRead, markAllNotificationsAsRead } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const unreadCount = notifications.filter(n => !n.read).length;

  const filteredNotifs = filter === 'unread' 
    ? notifications.filter(n => !n.read) 
    : notifications;

  const handleSelect = (notif: any) => {
    markNotificationAsRead(notif.id);
    if (notif.link) {
      navigate(notif.link);
    }
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition"
        title="Notifications"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-amber-500 text-white rounded-full text-[10px] font-bold flex items-center justify-center animate-pulse">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 z-50 overflow-hidden animate-fadeIn">
            <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h4 className="text-sm font-bold text-slate-800">Notifications</h4>
                <p className="text-xs text-slate-500">{unreadCount} unread alerts</p>
              </div>
              <div className="flex items-center gap-2">
                {unreadCount > 0 && (
                  <button
                    onClick={markAllNotificationsAsRead}
                    className="text-xs text-blue-600 hover:text-blue-800 flex items-center gap-1 font-medium"
                  >
                    <CheckCheck className="w-3.5 h-3.5" /> Mark all read
                  </button>
                )}
              </div>
            </div>

            {/* Filter */}
            <div className="flex border-b border-slate-100 px-4 py-2 text-xs font-medium text-slate-600 gap-2 bg-white">
              <button
                onClick={() => setFilter('all')}
                className={`px-2.5 py-1 rounded-md transition ${filter === 'all' ? 'bg-slate-100 text-slate-900 font-semibold' : 'hover:bg-slate-50'}`}
              >
                All ({notifications.length})
              </button>
              <button
                onClick={() => setFilter('unread')}
                className={`px-2.5 py-1 rounded-md transition ${filter === 'unread' ? 'bg-slate-100 text-slate-900 font-semibold' : 'hover:bg-slate-50'}`}
              >
                Unread ({unreadCount})
              </button>
            </div>

            {/* List */}
            <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
              {filteredNotifs.length === 0 ? (
                <div className="py-8 text-center text-slate-400 text-xs">
                  No notifications to display
                </div>
              ) : (
                filteredNotifs.map(n => (
                  <div
                    key={n.id}
                    onClick={() => handleSelect(n)}
                    className={`p-3.5 hover:bg-slate-50 cursor-pointer transition ${!n.read ? 'bg-blue-50/40' : ''}`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h5 className={`text-xs font-semibold ${!n.read ? 'text-blue-900' : 'text-slate-800'}`}>
                        {n.title}
                      </h5>
                      <span className="text-[10px] text-slate-400 whitespace-nowrap flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {n.createdAt}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1 leading-snug">{n.message}</p>
                  </div>
                ))
              )}
            </div>

            <div className="p-2.5 bg-slate-50 border-t border-slate-100 text-center">
              <button
                onClick={() => {
                  navigate('/admin/notifications');
                  setIsOpen(false);
                }}
                className="text-xs text-blue-700 hover:text-blue-900 font-medium"
              >
                View Full Notification Center →
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

