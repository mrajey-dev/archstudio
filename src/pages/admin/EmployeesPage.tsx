import React, { useState } from 'react';
import { 
  UserCheck, 
  Users, 
  Search, 
  Plus, 
  Mail, 
  Phone, 
  Award, 
  CheckCircle2, 
  HardHat, 
  Compass, 
  Building,
  TrendingUp,
  X
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatINR, formatDate } from '../../utils/formatters';

export const EmployeesPage: React.FC = () => {
  const { employees, tasks, projects, addEmployee } = useApp();

  const [selectedDept, setSelectedDept] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);

  // Form states
  const [fullName, setFullName] = useState('');
  const [dept, setDept] = useState<'Architecture' | 'Interior Design' | 'Engineering' | 'Construction' | 'Site Management' | 'Accounts' | 'Administration'>('Architecture');
  const [designation, setDesignation] = useState('');
  const [salary, setSalary] = useState('160000');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [skills, setSkills] = useState('Revit, AutoCAD, V-Ray');

  const departments = ['All', 'Architecture', 'Interior Design', 'Construction', 'Site Management', 'Accounts', 'Administration'];

  const filteredEmployees = employees.filter(emp => {
    const matchesDept = selectedDept === 'All' || emp.department === selectedDept;
    const matchesSearch = emp.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          emp.designation.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          emp.employeeCode.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDept && matchesSearch;
  });

  const handleAddEmployee = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName) return;

    addEmployee({
      fullName,
      department: dept,
      designation: designation || 'Architectural Designer',
      salary: Number(salary) || 150000,
      mobileNumber: phone || '+91 98000 00000',
      email: email || 'staff@apexstudio.in',
      skills: skills.split(',').map(s => s.trim())
    });

    setModalOpen(false);
    setFullName('');
    setDesignation('');
  };

  const avgAttendance = Math.round(employees.reduce((acc, curr) => acc + curr.attendanceRate, 0) / employees.length);
  const avgPerf = (employees.reduce((acc, curr) => acc + curr.performanceScore, 0) / employees.length).toFixed(2);

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <UserCheck className="w-6 h-6 text-blue-900" />
            Employees & Staff Management
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Directory of registered architects, project managers, site supervisors, and cost accountants.
          </p>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-xs transition"
        >
          <Plus className="w-4 h-4" /> + Onboard Staff Member
        </button>
      </div>

      {/* KPI Counters */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200">
          <span className="text-[10px] text-slate-400 uppercase font-semibold">Total Personnel</span>
          <p className="text-2xl font-black text-slate-900 font-mono">{employees.length}</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200">
          <span className="text-[10px] text-slate-400 uppercase font-semibold">Avg Attendance Rate</span>
          <p className="text-2xl font-black text-emerald-700 font-mono">{avgAttendance}%</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200">
          <span className="text-[10px] text-slate-400 uppercase font-semibold">Avg Performance Score</span>
          <p className="text-2xl font-black text-blue-700 font-mono">{avgPerf} / 5.0</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200">
          <span className="text-[10px] text-slate-400 uppercase font-semibold">Monthly Payroll Cost</span>
          <p className="text-2xl font-black text-slate-900 font-mono truncate">
            {formatINR(employees.reduce((a, c) => a + c.salary, 0))}
          </p>
        </div>
      </div>

      {/* Filters and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search by name, code, designation..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:bg-white focus:border-blue-600 outline-none"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto text-xs">
          <span className="text-slate-400 font-medium">Department:</span>
          {departments.map(d => (
            <button
              key={d}
              onClick={() => setSelectedDept(d)}
              className={`px-2.5 py-1 rounded-lg transition whitespace-nowrap ${
                selectedDept === d ? 'bg-blue-900 text-white font-bold' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      {/* Employee Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEmployees.map(emp => {
          const activeTasksCount = tasks.filter(t => t.assignedToId === emp.id && t.status !== 'Completed').length;
          const assignedProjectsList = projects.filter(p => emp.assignedProjectIds.includes(p.id));

          return (
            <div key={emp.id} className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 space-y-4 hover:border-blue-400 transition">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img src={emp.profilePhoto} alt={emp.fullName} className="w-12 h-12 rounded-xl object-cover border border-slate-200" />
                  <div>
                    <span className="text-[10px] font-mono font-bold text-slate-400">{emp.employeeCode}</span>
                    <h3 className="text-sm font-bold text-slate-900">{emp.fullName}</h3>
                    <p className="text-xs text-amber-700 font-medium">{emp.designation}</p>
                  </div>
                </div>
                <span className="px-2 py-0.5 bg-blue-50 text-blue-800 border border-blue-200 rounded text-[10px] font-bold">
                  {emp.department}
                </span>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-1 text-[10px]">
                {emp.skills.map((s, i) => (
                  <span key={i} className="px-2 py-0.5 bg-slate-100 rounded text-slate-600 font-medium">
                    {s}
                  </span>
                ))}
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-3 gap-2 p-2.5 bg-slate-50 rounded-xl text-xs text-center border border-slate-100">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">Tasks</span>
                  <p className="font-bold text-slate-800">{activeTasksCount} active</p>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">Attendance</span>
                  <p className="font-bold text-emerald-700">{emp.attendanceRate}%</p>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">Score</span>
                  <p className="font-bold text-blue-700">{emp.performanceScore} / 5</p>
                </div>
              </div>

              {/* Contact and Salary */}
              <div className="space-y-1 text-xs text-slate-500 pt-2 border-t border-slate-100">
                <p className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-slate-400" /> {emp.mobileNumber}</p>
                <p className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-slate-400" /> {emp.email}</p>
                <div className="flex justify-between items-center pt-1 text-[11px]">
                  <span>Monthly Salary:</span>
                  <span className="font-mono font-bold text-slate-900">{formatINR(emp.salary)}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white w-full max-w-lg rounded-2xl p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-base font-bold text-slate-900">Onboard Employee</h3>
              <button onClick={() => setModalOpen(false)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>
            <form onSubmit={handleAddEmployee} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={e => setFullName(e.target.value)}
                  placeholder="e.g. Ar. Rajesh Menon"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Department</label>
                  <select
                    value={dept}
                    onChange={e => setDept(e.target.value as any)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  >
                    <option value="Architecture">Architecture</option>
                    <option value="Interior Design">Interior Design</option>
                    <option value="Construction">Construction</option>
                    <option value="Site Management">Site Management</option>
                    <option value="Accounts">Accounts</option>
                    <option value="Administration">Administration</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold mb-1">Designation</label>
                  <input
                    type="text"
                    value={designation}
                    onChange={e => setDesignation(e.target.value)}
                    placeholder="e.g. Senior BIM Architect"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Mobile Number</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    placeholder="+91 98000 00000"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Monthly Salary (₹)</label>
                  <input
                    type="number"
                    value={salary}
                    onChange={e => setSalary(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  />
                </div>
              </div>
              <div>
                <label className="block font-semibold mb-1">Skills (comma separated)</label>
                <input
                  type="text"
                  value={skills}
                  onChange={e => setSkills(e.target.value)}
                  placeholder="AutoCAD, Rhino 3D, Vastu, Structural Planning"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setModalOpen(false)} className="px-3 py-1.5 border rounded-lg">Cancel</button>
                <button type="submit" className="px-4 py-1.5 bg-blue-900 text-white rounded-lg font-bold">Onboard Staff</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

