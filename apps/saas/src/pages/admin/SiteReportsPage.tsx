import React, { useState } from 'react';
import { HardHat, Search, Plus, Calendar, CloudSun, Users, CheckCircle2, MapPin, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatDate } from '../../utils/formatters';

export const SiteReportsPage: React.FC = () => {
  const { siteReports, projects, employees, addDailySiteReport } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);

  // Form states
  const [projId, setProjId] = useState(projects[0]?.id || 'PRJ-2026-001');
  const [date, setDate] = useState(new Date().toISOString().substring(0, 10));
  const [weather, setWeather] = useState<any>('Sunny & Clear');
  const [workDone, setWorkDone] = useState('');
  const [workPlanned, setWorkPlanned] = useState('');
  const [photoUrl, setPhotoUrl] = useState('https://images.unsplash.com/photo-1541888946425-d0fbb186156a?auto=format&fit=crop&w=800&q=80');

  const filteredReports = siteReports.filter(r => 
    r.projectName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.supervisorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.workCompletedToday.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateReport = (e: React.FormEvent) => {
    e.preventDefault();
    const p = projects.find(pr => pr.id === projId) || projects[0];

    addDailySiteReport({
      projectId: p.id,
      projectName: p.name,
      date,
      weatherCondition: weather,
      workCompletedToday: workDone || 'Civil progress logged on site.',
      workPlannedTomorrow: workPlanned || 'Continue next phase.',
      completionProgressIncrement: 1,
      sitePhotos: [
        { url: photoUrl, caption: 'Daily site progress update' }
      ]
    });

    setModalOpen(false);
    setWorkDone('');
    setWorkPlanned('');
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <HardHat className="w-6 h-6 text-blue-900" />
            Site Management & Daily Logs
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Real-time daily reports logged by site supervisors, weather records, labor attendance, and verified photos.
          </p>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-xs transition"
        >
          <Plus className="w-4 h-4" /> + Log Daily Site Report
        </button>
      </div>

      {/* Reports List */}
      <div className="space-y-6">
        {filteredReports.map(report => (
          <div key={report.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-3">
                <span className="text-base font-bold text-slate-900">{report.projectName}</span>
                <span className="px-2.5 py-0.5 rounded bg-blue-100 text-blue-800 font-mono text-xs font-bold">
                  {formatDate(report.date)}
                </span>
                <span className="text-xs text-slate-600 bg-slate-100 px-2 py-0.5 rounded font-medium">
                  {report.weatherCondition}
                </span>
              </div>
              <span className="text-xs text-slate-500 font-medium">Logged by {report.supervisorName}</span>
            </div>

            {/* Labor Tally */}
            <div className="space-y-1.5">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Labor Deployment:</span>
              <div className="flex flex-wrap gap-2 text-xs">
                {report.laborAttendance.map((lab, i) => (
                  <span key={i} className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-medium">
                    {lab.category}: <strong className="text-slate-900">{lab.count}</strong>
                  </span>
                ))}
              </div>
            </div>

            {/* Work details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
                <strong className="text-slate-800">Work Completed:</strong>
                <p className="text-slate-600 leading-relaxed">{report.workCompletedToday}</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
                <strong className="text-slate-800">Plan for Tomorrow:</strong>
                <p className="text-slate-600 leading-relaxed">{report.workPlannedTomorrow}</p>
              </div>
            </div>

            {/* Site Photos */}
            {report.sitePhotos && report.sitePhotos.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                {report.sitePhotos.map((photo, i) => (
                  <div key={i} className="space-y-1">
                    <div className="rounded-xl overflow-hidden h-44 border border-slate-200">
                      <img src={photo.url} alt={photo.caption} className="w-full h-full object-cover" />
                    </div>
                    <p className="text-[11px] text-slate-500">{photo.caption}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white w-full max-w-lg rounded-2xl p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-base font-bold text-slate-900">Submit Daily Progress Report</h3>
              <button onClick={() => setModalOpen(false)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>
            <form onSubmit={handleCreateReport} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Project</label>
                  <select
                    value={projId}
                    onChange={e => setProjId(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  >
                    {projects.map(p => (
                      <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold mb-1">Date</label>
                  <input
                    type="date"
                    value={date}
                    onChange={e => setDate(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  />
                </div>
              </div>
              <div>
                <label className="block font-semibold mb-1">Weather Condition</label>
                <select
                  value={weather}
                  onChange={e => setWeather(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                >
                  <option value="Sunny & Clear">Sunny & Clear</option>
                  <option value="Partly Cloudy">Partly Cloudy</option>
                  <option value="Rainy / Wet">Rainy / Wet</option>
                  <option value="Extreme Heat">Extreme Heat</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold mb-1">Work Completed Today *</label>
                <textarea
                  rows={2}
                  required
                  value={workDone}
                  onChange={e => setWorkDone(e.target.value)}
                  placeholder="e.g. Completed dry lay of Italian marble in Entrance Foyer..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Work Planned Tomorrow</label>
                <textarea
                  rows={2}
                  value={workPlanned}
                  onChange={e => setWorkPlanned(e.target.value)}
                  placeholder="e.g. Marble epoxy grouting and Schüco window sub-frames..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setModalOpen(false)} className="px-3 py-1.5 border rounded-lg">Cancel</button>
                <button type="submit" className="px-4 py-1.5 bg-blue-900 text-white rounded-lg font-bold">Submit Report</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

