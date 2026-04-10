import { useEffect, useState, useContext } from 'react';
import api from '../api/axios';
import { AuthContext } from '../contexts/AuthContext';
import TimetableGrid from '../components/TimetableGrid';

const DepartmentAdminDashboard = () => {
  const { logout, user } = useContext(AuthContext);
  const [departments, setDepartments] = useState<any[]>([]);
  const [rooms, setRooms] = useState<any[]>([]);
  const [timetables, setTimetables] = useState<any[]>([]);
  const [selectedRoom, setSelectedRoom] = useState('');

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

  const myDeptName = departments.find(d => d._id === user?.departmentId)?.name || 'Unknown Department';

  return (
    <div className="dashboard-layout">
      <div className="sidebar">
        <h2 className="mb-2" style={{ color: 'var(--primary)' }}>Dept Admin</h2>
        <div className="text-muted mb-6" style={{ fontSize: '0.875rem' }}>{myDeptName}</div>
        <div className="text-muted mb-4 text-sm">Welcome, {user?.name}</div>
        <button className="btn btn-danger w-full mt-auto" onClick={logout}>Log Out</button>
      </div>
      <div className="main-content">
        <h1 className="mb-2">Timetable Editor</h1>
        <p className="text-muted mb-6">You can edit subjects only for cells assigned to <strong>{myDeptName}</strong>.</p>

        <div className="card">
          <div className="flex justify-between items-center mb-4">
            <h3>Timetable View</h3>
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
              userRole="department_admin" 
              userDepartmentId={user?.departmentId}
              roomId={selectedRoom}
              onTimetableUpdate={fetchTimetables}
            />
          ) : (
             <div className="text-center text-muted p-4 border border-color" style={{ borderRadius: 'var(--radius-md)', borderStyle: 'dashed' }}>
               Please select a room to view the timetable.
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DepartmentAdminDashboard;
