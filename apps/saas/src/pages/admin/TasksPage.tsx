import React, { useState } from 'react';
import { 
  CalendarClock, 
  Kanban, 
  List, 
  Calendar as CalendarIcon, 
  GanttChartSquare, 
  Plus, 
  Search, 
  Filter, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  ChevronRight,
  User,
  X
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatDate, getPriorityBadgeClass, getStatusBadgeClass } from '../../utils/formatters';
import { TaskStatus, TaskPriority } from '../../types';

export const TasksPage: React.FC = () => {
  const { tasks, projects, employees, addTask, updateTask } = useApp();

  const [view, setView] = useState<'kanban' | 'list' | 'gantt' | 'calendar'>('kanban');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [selectedPriority, setSelectedPriority] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [createModalOpen, setCreateModalOpen] = useState(false);

  // Form states
  const [title, setTitle] = useState('');
  const [projectId, setProjectId] = useState(projects[0]?.id || 'PRJ-2026-001');
  const [assigneeId, setAssigneeId] = useState(employees[3]?.id || 'emp-4');
  const [priority, setPriority] = useState<TaskPriority>('High');
  const [dueDate, setDueDate] = useState('2026-12-15');
  const [desc, setDesc] = useState('');

  const filteredTasks = tasks.filter(t => {
    const matchesStatus = selectedStatus === 'All' || t.status === selectedStatus;
    const matchesPriority = selectedPriority === 'All' || t.priority === selectedPriority;
    const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          t.assignedToName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (t.projectName && t.projectName.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesStatus && matchesPriority && matchesSearch;
  });

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;
    const p = projects.find(pr => pr.id === projectId) || projects[0];
    const emp = employees.find(e => e.id === assigneeId) || employees[0];

    addTask({
      projectId: p.id,
      projectName: p.name,
      title,
      description: desc,
      assignedToId: emp.id,
      assignedToName: emp.fullName,
      assignedToAvatar: emp.profilePhoto,
      assignedDepartment: emp.department,
      priority,
      dueDate,
      status: 'Pending',
      completionPercentage: 0
    });

    setCreateModalOpen(false);
    setTitle('');
    setDesc('');
  };

  const kanbanColumns: TaskStatus[] = ['Pending', 'In Progress', 'Under Review', 'Completed', 'Delayed', 'On Hold'];

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <CalendarClock className="w-6 h-6 text-blue-900" />
            Project Timeline & Task Management
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Gantt scheduling, Kanban dispatch, calendar milestones, and employee task tracking.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* View Switcher */}
          <div className="flex items-center p-1 bg-slate-100 rounded-xl border border-slate-200 text-xs font-semibold">
            <button
              onClick={() => setView('kanban')}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition ${view === 'kanban' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'}`}
            >
              <Kanban className="w-3.5 h-3.5" /> Kanban
            </button>
            <button
              onClick={() => setView('gantt')}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition ${view === 'gantt' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'}`}
            >
              <GanttChartSquare className="w-3.5 h-3.5" /> Gantt View
            </button>
            <button
              onClick={() => setView('list')}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition ${view === 'list' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'}`}
            >
              <List className="w-3.5 h-3.5" /> Task List
            </button>
            <button
              onClick={() => setView('calendar')}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition ${view === 'calendar' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'}`}
            >
              <CalendarIcon className="w-3.5 h-3.5" /> Calendar
            </button>
          </div>

          <button
            onClick={() => setCreateModalOpen(true)}
            className="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs transition"
          >
            <Plus className="w-4 h-4" /> + Create Task
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search tasks by title, assignee, project..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:bg-white focus:border-blue-600 outline-none"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto text-xs">
          <span className="text-slate-400 font-medium">Priority:</span>
          {['All', 'Urgent', 'High', 'Medium', 'Low'].map(p => (
            <button
              key={p}
              onClick={() => setSelectedPriority(p)}
              className={`px-2.5 py-1 rounded-lg transition ${selectedPriority === p ? 'bg-blue-900 text-white font-bold' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Kanban View */}
      {view === 'kanban' && (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {kanbanColumns.map(col => {
            const colTasks = filteredTasks.filter(t => t.status === col);

            return (
              <div key={col} className="bg-slate-100/70 p-3.5 rounded-2xl border border-slate-200/80 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">{col}</span>
                  <span className="text-[10px] font-mono font-bold bg-white px-2 py-0.5 rounded-full text-slate-600 shadow-xs">
                    {colTasks.length}
                  </span>
                </div>

                <div className="space-y-3">
                  {colTasks.length === 0 ? (
                    <div className="py-8 text-center text-slate-400 text-[11px]">No tasks</div>
                  ) : (
                    colTasks.map(t => (
                      <div key={t.id} className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-xs space-y-2 hover:border-blue-400 transition">
                        <div className="flex items-center justify-between">
                          <span className={`text-[9px] px-2 py-0.5 rounded font-bold ${getPriorityBadgeClass(t.priority)}`}>
                            {t.priority}
                          </span>
                          <span className="text-[10px] text-slate-400 font-mono">Due: {formatDate(t.dueDate)}</span>
                        </div>
                        <h4 className="text-xs font-bold text-slate-900 leading-snug">{t.title}</h4>
                        <p className="text-[10px] text-blue-700 font-medium truncate">{t.projectName}</p>
                        <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-[11px]">
                          <div className="flex items-center gap-1.5">
                            <img src={t.assignedToAvatar} alt={t.assignedToName} className="w-5 h-5 rounded-full object-cover" />
                            <span className="text-slate-700 font-medium text-[11px] truncate max-w-[80px]">{t.assignedToName.split(' ')[0]}</span>
                          </div>
                          <span className="font-mono text-slate-600 font-bold">{t.completionPercentage}%</span>
                        </div>

                        {/* Quick state switcher */}
                        <div className="pt-1 flex justify-between items-center text-[10px]">
                          <select
                            value={t.status}
                            onChange={e => updateTask(t.id, { status: e.target.value as TaskStatus })}
                            className="bg-slate-50 border border-slate-200 rounded px-1.5 py-0.5 text-slate-700 text-[10px]"
                          >
                            <option value="Pending">Pending</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Under Review">Under Review</option>
                            <option value="Completed">Completed</option>
                            <option value="Delayed">Delayed</option>
                            <option value="On Hold">On Hold</option>
                          </select>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Gantt Chart View */}
      {view === 'gantt' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900">Interactive Architectural Gantt Roadmap</h3>
            <span className="text-xs text-slate-500 font-mono">Q4 2026 Schedule</span>
          </div>

          <div className="space-y-4">
            {filteredTasks.map((t, idx) => {
              const startOffset = (idx * 8) % 60;
              const duration = 25 + ((idx * 7) % 30);

              return (
                <div key={t.id} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-bold text-slate-800">{t.title}</span>
                    <span className="text-slate-500 font-mono">{t.assignedToName} • {formatDate(t.dueDate)}</span>
                  </div>
                  <div className="w-full bg-slate-100 h-6 rounded-lg overflow-hidden relative border border-slate-200/60">
                    <div
                      className={`h-full rounded-md absolute flex items-center px-2 text-[10px] font-bold text-white shadow-xs ${
                        t.status === 'Completed' ? 'bg-emerald-600' :
                        t.priority === 'Urgent' ? 'bg-rose-600' : 'bg-blue-600'
                      }`}
                      style={{ left: `${startOffset}%`, width: `${duration}%` }}
                    >
                      <span className="truncate">{t.status} ({t.completionPercentage}%)</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* List View */}
      {view === 'list' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Task Details</th>
                <th className="py-3 px-4">Project</th>
                <th className="py-3 px-4">Assignee</th>
                <th className="py-3 px-4">Priority</th>
                <th className="py-3 px-4">Due Date</th>
                <th className="py-3 px-4">Progress</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filteredTasks.map(t => (
                <tr key={t.id} className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-bold text-slate-900">{t.title}</td>
                  <td className="py-3 px-4 text-blue-700 font-medium">{t.projectName}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-1.5">
                      <img src={t.assignedToAvatar} alt={t.assignedToName} className="w-6 h-6 rounded-full object-cover" />
                      <span>{t.assignedToName}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${getPriorityBadgeClass(t.priority)}`}>
                      {t.priority}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-mono">{formatDate(t.dueDate)}</td>
                  <td className="py-3 px-4 font-mono font-bold">{t.completionPercentage}%</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${getStatusBadgeClass(t.status)}`}>
                      {t.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    {t.status !== 'Completed' && (
                      <button
                        onClick={() => updateTask(t.id, { status: 'Completed', completionPercentage: 100 })}
                        className="text-xs text-emerald-700 font-bold hover:underline"
                      >
                        Complete ✓
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Calendar View */}
      {view === 'calendar' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-base font-bold text-slate-900">Task Deadlines by Calendar Schedule</h3>
            <span className="text-xs text-slate-500">November - December 2026</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTasks.map(t => (
              <div key={t.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1 font-mono font-bold text-slate-700">
                    <CalendarIcon className="w-3.5 h-3.5 text-blue-600" /> {formatDate(t.dueDate)}
                  </span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${getPriorityBadgeClass(t.priority)}`}>
                    {t.priority}
                  </span>
                </div>
                <h4 className="text-xs font-bold text-slate-900">{t.title}</h4>
                <p className="text-[11px] text-slate-500">Assigned: {t.assignedToName} ({t.assignedDepartment})</p>
                <div className="pt-2 border-t border-slate-200 flex justify-between items-center text-[10px]">
                  <span className="text-blue-700 font-semibold">{t.projectName}</span>
                  <span className="font-bold font-mono">{t.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Modal */}
      {createModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white w-full max-w-lg rounded-2xl p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-base font-bold text-slate-900">Create Task</h3>
              <button onClick={() => setCreateModalOpen(false)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>
            <form onSubmit={handleCreateTask} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold mb-1">Task Title *</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  placeholder="e.g. Italian Statuario Marble Laying"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Project</label>
                  <select
                    value={projectId}
                    onChange={e => setProjectId(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  >
                    {projects.map(p => (
                      <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold mb-1">Assignee</label>
                  <select
                    value={assigneeId}
                    onChange={e => setAssigneeId(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  >
                    {employees.map(e => (
                      <option key={e.id} value={e.id}>{e.fullName} ({e.department})</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Priority</label>
                  <select
                    value={priority}
                    onChange={e => setPriority(e.target.value as any)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Urgent">Urgent</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold mb-1">Due Date</label>
                  <input
                    type="date"
                    value={dueDate}
                    onChange={e => setDueDate(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  />
                </div>
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setCreateModalOpen(false)} className="px-3 py-1.5 border rounded-lg">Cancel</button>
                <button type="submit" className="px-4 py-1.5 bg-blue-900 text-white rounded-lg font-bold">Create Task</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

