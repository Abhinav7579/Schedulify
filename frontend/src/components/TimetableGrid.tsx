import { useState } from 'react';
import api from '../api/axios';

interface Slot {
  _id?: string;
  timeStart: string;
  timeEnd: string;
  departmentId?: any; // object from populate, or simple string
  subject?: string;
}

interface Timetable {
  _id?: string;
  roomId: string;
  day: string;
  slots: Slot[];
}

interface Props {
  timetables: Timetable[];
  departments: any[];
  userRole: 'super_admin' | 'department_admin';
  userDepartmentId?: string;
  roomId: string;
  onTimetableUpdate: () => void;
}

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const TIME_SLOTS = [
  { start: '09:00', end: '10:00' },
  { start: '10:00', end: '11:00' },
  { start: '11:00', end: '12:00' },
  { start: '12:00', end: '13:00' },
  { start: '13:00', end: '14:00' },
  { start: '14:00', end: '15:00' },
  { start: '15:00', end: '16:00' },
  { start: '16:00', end: '17:00' }
];

const TimetableGrid: React.FC<Props> = ({ timetables, departments, userRole, userDepartmentId, roomId, onTimetableUpdate }) => {
  const [editingSlot, setEditingSlot] = useState<{ day: string, timeStart: string } | null>(null);
  const [editData, setEditData] = useState<{ departmentId?: string, subject?: string }>({});

  const getSlotData = (day: string, timeStart: string): Slot | undefined => {
    const timetable = timetables.find(t => t.day === day);
    if (!timetable) return undefined;
    return timetable.slots.find(s => s.timeStart === timeStart);
  };

  const getTimetableId = (day: string) => {
    return timetables.find(t => t.day === day)?._id;
  };

  const handleSlotClick = (day: string, timeStart: string, slot?: Slot) => {
    if (userRole === 'super_admin') {
      setEditingSlot({ day, timeStart });
      setEditData({ departmentId: slot?.departmentId?._id || slot?.departmentId || '', subject: slot?.subject || '' });
    } else if (userRole === 'department_admin') {
      const slotDeptId = slot?.departmentId?._id || slot?.departmentId;
      if (slotDeptId === userDepartmentId) {
        setEditingSlot({ day, timeStart });
        setEditData({ subject: slot?.subject || '' });
      }
    }
  };

  const handleSave = async (day: string, timeStart: string) => {
    try {
      const slotData = getSlotData(day, timeStart);
      const timeEnd = TIME_SLOTS.find(ts => ts.start === timeStart)?.end || '';

      if (userRole === 'super_admin') {
        const timetable = timetables.find(t => t.day === day) || { day, roomId, slots: [] };
        
        const newSlots = [...timetable.slots];
        const existingSlotIndex = newSlots.findIndex(s => s.timeStart === timeStart);
        
        if (existingSlotIndex >= 0) {
          newSlots[existingSlotIndex] = { ...newSlots[existingSlotIndex], departmentId: editData.departmentId };
        } else {
          newSlots.push({ timeStart, timeEnd, departmentId: editData.departmentId });
        }

        await api.post('/timetables', { roomId, day, slots: newSlots });
      } else if (userRole === 'department_admin') {
        const tId = getTimetableId(day);
        if (tId && slotData?._id) {
          await api.put('/timetables/slot', {
            timetableId: tId,
            slotId: slotData._id,
            subject: editData.subject
          });
        }
      }
      
      setEditingSlot(null);
      onTimetableUpdate();
    } catch (error) {
      console.error('Failed to save slot', error);
      alert('Failed to save slot data.');
    }
  };

  return (
    <div className="table-container mt-4 animate-fade-in">
      <table className="timetable-grid">
        <thead>
          <tr>
            <th>Time</th>
            {DAYS.map(day => <th key={day}>{day}</th>)}
          </tr>
        </thead>
        <tbody>
          {TIME_SLOTS.map(({ start, end }) => (
            <tr key={start}>
              <td className="font-semibold text-muted" style={{ whiteSpace: 'nowrap' }}>{start} - {end}</td>
              {DAYS.map(day => {
                const isEditing = editingSlot?.day === day && editingSlot?.timeStart === start;
                const slot = getSlotData(day, start);
                const isEditable = userRole === 'super_admin' || (userRole === 'department_admin' && (slot?.departmentId?._id || slot?.departmentId) === userDepartmentId);
                
                return (
                  <td key={day} onClick={() => !isEditing && handleSlotClick(day, start, slot)} className={isEditable ? 'slot-editable' : ''}>
                    {isEditing ? (
                      <div className="flex-col gap-2" onClick={(e) => e.stopPropagation()}>
                        {userRole === 'super_admin' && (
                          <select 
                            className="form-select" 
                            style={{ padding: '0.25rem', fontSize: '0.875rem' }}
                            value={editData.departmentId || ''} 
                            onChange={(e) => setEditData({...editData, departmentId: e.target.value})}
                          >
                            <option value="">Select Dept</option>
                            {departments.map(d => <option key={d._id} value={d._id}>{d.name}</option>)}
                          </select>
                        )}
                        {userRole === 'department_admin' && (
                          <input 
                            type="text" 
                            className="form-input"
                            style={{ padding: '0.25rem', fontSize: '0.875rem' }}
                            placeholder="Subject"
                            value={editData.subject || ''}
                            onChange={(e) => setEditData({...editData, subject: e.target.value})}
                          />
                        )}
                        <div className="flex gap-2">
                          <button className="btn btn-primary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }} onClick={() => handleSave(day, start)}>Save</button>
                          <button className="btn btn-secondary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }} onClick={() => setEditingSlot(null)}>Cancel</button>
                        </div>
                      </div>
                    ) : (
                      <div className="slot-card">
                        {slot ? (
                          <>
                            <div className="font-semibold" style={{ fontSize: '0.875rem' }}>
                              {slot.departmentId?.name || departments.find(d => d._id === slot.departmentId)?.name || 'Needs Dept'}
                            </div>
                            <div className="text-muted" style={{ fontSize: '0.75rem', marginTop: '0.25rem' }}>
                              {slot.subject || (userRole === 'department_admin' && (slot.departmentId?._id || slot.departmentId) === userDepartmentId ? 'Add Subject' : 'No Subject')}
                            </div>
                          </>
                        ) : (
                          <div className="text-muted text-center" style={{ fontSize: '0.875rem' }}>
                            {userRole === 'super_admin' ? '+' : '-'}
                          </div>
                        )}
                      </div>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TimetableGrid;
