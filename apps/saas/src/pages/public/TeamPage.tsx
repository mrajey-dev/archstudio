import React from 'react';
import { useApp } from '../../context/AppContext';
import { Award, Compass, Mail } from 'lucide-react';

export const TeamPage: React.FC = () => {
  const { websiteCMS, employees } = useApp();

  return (
    <div className="space-y-16 py-12 max-w-7xl mx-auto px-4 sm:px-6">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-bold text-amber-700 uppercase tracking-widest">Our Collective Talent</span>
        <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
          Architects, Interior Visionaries & Structural Engineers
        </h1>
        <p className="text-sm sm:text-base text-slate-600 font-light leading-relaxed">
          A multi-disciplinary studio of 45+ registered architects, BIM modelers, project managers, and master craftspeople dedicated to precision.
        </p>
      </div>

      {/* Leadership Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {websiteCMS.teamMembers.map((member) => (
          <div key={member.id} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4 text-center">
            <div className="relative w-36 h-36 mx-auto rounded-2xl overflow-hidden border-2 border-amber-500/40 shadow-md">
              <img src={member.photo} alt={member.name} className="w-full h-full object-cover" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">{member.name}</h3>
              <p className="text-xs font-semibold text-amber-700">{member.role}</p>
              <p className="text-[11px] text-slate-500 font-mono mt-0.5">{member.credentials}</p>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed text-left pt-2 border-t border-slate-100">
              {member.bio}
            </p>
          </div>
        ))}
      </div>

      {/* Full Team Roster by Department */}
      <div className="space-y-6 pt-8 border-t border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900">Project Leads & Site Engineers</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {employees.map(emp => (
            <div key={emp.id} className="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs flex items-center gap-3">
              <img src={emp.profilePhoto} alt={emp.fullName} className="w-12 h-12 rounded-xl object-cover border border-slate-200" />
              <div className="truncate">
                <h4 className="text-sm font-bold text-slate-900 truncate">{emp.fullName}</h4>
                <p className="text-xs text-amber-700 font-medium">{emp.designation}</p>
                <p className="text-[11px] text-slate-500 capitalize">{emp.department} • {emp.skills.slice(0, 2).join(', ')}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
