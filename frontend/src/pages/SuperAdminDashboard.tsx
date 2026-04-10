import { useEffect, useState, useContext } from 'react';
import api from '../api/axios';
import { AuthContext } from '../contexts/AuthContext';
import TimetableGrid from '../components/TimetableGrid';

const SuperAdminDashboard = () => {
  const { logout, user } = useContext(AuthContext);
  const [departments, setDepartments] = useState<any[]>([]);
  const [rooms, setRooms] = useState<any[]>([]);
  const [timetables, setTimetables] = useState<any[]>([]);
  const [selectedRoom, setSelectedRoom] = useState('');
  
  const [deptName, setDeptName] = useState('');
  const [roomName, setRoomName] = useState('');

  const fetchData = async () => {
    try {
      const [deptRes, roomRes] = await Promise.all([
        api.get('/departments'),
        api.get('/rooms')
      ]);
      setDepartments(deptRes.data);
      setRooms(roomRes.data);
      if (roomRes.data.length > 0 && !selectedRoom) {
        setSelectedRoom(roomRes.data[0]._id);
      }
    } catch (error) {
      console.error('Failed to fetch data', error);
    }
  };

  const fetchTimetables = async () => {
    if (!selectedRoom) return;
    try {
      const res = await api.get(`/timetables?roomId=${selectedRoom}`);
      setTimetables(res.data);
    } catch (error) {
      console.error('Failed to fetch timetables', error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    fetchTimetables();
  }, [selectedRoom]);

  const handleCreateDept = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/departments', { name: deptName });
      setDeptName('');
      fetchData();
    } catch (error) {
      console.error(error);
      alert('Failed to create department');
    }
  };

  const handleCreateRoom = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/rooms', { name: roomName });
      setRoomName('');
      fetchData();
    } catch (error) {
      console.error(error);
      alert('Failed to create room');
    }
  };

  // Also need a form to create Department Admins, keeping it simple for the user.
  const [adminEmail, setAdminEmail] = useState('');
  const [adminName, setAdminName] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [adminDeptId, setAdminDeptId] = useState('');

  const handleCreateAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/auth/register', { 
        name: adminName, email: adminEmail, password: adminPassword, 
        role: 'department_admin', departmentId: adminDeptId 
      });
      alert('Department Admin created successfully');
      setAdminName(''); setAdminEmail(''); setAdminPassword(''); setAdminDeptId('');
    } catch (error) {
      console.error(error);
      alert('Failed to create admin');
    }
  }

  return (
    <div className="dashboard-layout">
      <div className="sidebar">
        <h2 className="mb-6" style={{ color: 'var(--primary)' }}>Super Admin</h2>
        <div className="text-muted mb-4 text-sm">Welcome, {user?.name}</div>
        <button className="btn btn-danger w-full mt-auto" onClick={logout}>Log Out</button>
      </div>
      <div className="main-content">
        <h1 className="mb-6">Dashboard Overview</h1>

        <div className="grid grid-cols-2 gap-6 mb-6">
          <div className="card">
            <h3 className="mb-4">Create Department</h3>
            <form onSubmit={handleCreateDept} className="flex gap-2">
              <input type="text" className="form-input" placeholder="e.g. Computer Science" value={deptName} onChange={e=>setDeptName(e.target.value)} required />
              <button type="submit" className="btn btn-primary">Add</button>
            </form>
          </div>

          <div className="card">
            <h3 className="mb-4">Create Room</h3>
            <form onSubmit={handleCreateRoom} className="flex gap-2">
              <input type="text" className="form-input" placeholder="e.g. Room 101" value={roomName} onChange={e=>setRoomName(e.target.value)} required />
              <button type="submit" className="btn btn-primary">Add</button>
            </form>
          </div>
        </div>

        <div className="card mb-6">
          <h3 className="mb-4">Create Department Admin</h3>
          <form onSubmit={handleCreateAdmin} className="grid grid-cols-3 gap-4">
            <input type="text" className="form-input" placeholder="Name" value={adminName} onChange={e=>setAdminName(e.target.value)} required />
            <input type="email" className="form-input" placeholder="Email" value={adminEmail} onChange={e=>setAdminEmail(e.target.value)} required />
            <input type="password" className="form-input" placeholder="Password" value={adminPassword} onChange={e=>setAdminPassword(e.target.value)} required />
            <select className="form-select" value={adminDeptId} onChange={e=>setAdminDeptId(e.target.value)} required>
              <option value="">Select Department...</option>
              {departments.map((d: any) => <option key={d._id} value={d._id}>{d.name}</option>)}
            </select>
            <button type="submit" className="btn btn-primary">Create Admin</button>
          </form>
        </div>

        <div className="card">
          <div className="flex justify-between items-center mb-4">
            <h3>Timetable Management</h3>
            <div className="flex items-center gap-2">
              <label className="form-label mb-0">Select Room:</label>
              <select className="form-select" value={selectedRoom} onChange={(e) => setSelectedRoom(e.target.value)} style={{ width: '200px' }}>
                <option value="">Choose...</option>
                {rooms.map((r: any) => <option key={r._id} value={r._id}>{r.name}</option>)}
              </select>
            </div>
          </div>
          
          {selectedRoom ? (
            <TimetableGrid 
              timetables={timetables} 
              departments={departments} 
              userRole="super_admin" 
              roomId={selectedRoom}
              onTimetableUpdate={fetchTimetables}
            />
          ) : (
             <div className="text-center text-muted p-4 border border-color" style={{ borderRadius: 'var(--radius-md)', borderStyle: 'dashed' }}>
               Please select a room to configure its timetable.
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SuperAdminDashboard;
