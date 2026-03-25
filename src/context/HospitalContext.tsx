import { Bed, Patient, initialBeds, initialPatients, BedStatus, Department, Doctor, doctors } from '@/data/mockData';
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { toast } from 'react-hot-toast';

export interface AppointmentRequest {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  dept: Department;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: string;
}

interface HospitalContextType {
  beds: Bed[];
  patients: Patient[];
  doctorsList: Doctor[];
  appointmentRequests: AppointmentRequest[];
  updateBedStatus: (id: string, status: BedStatus) => void;
  addPatient: (name: string, department: Department, doctorId?: string) => void;
  updatePatientStatus: (id: string, status: Patient['status']) => void;
  requestAppointment: (patientId: string, patientName: string, doctorId: string, dept: Department) => void;
  handleAppointmentAction: (requestId: string, action: 'accept' | 'reject') => void;
}

const HospitalContext = createContext<HospitalContextType | undefined>(undefined);

export const HospitalProvider = ({ children }: { children: ReactNode }) => {
  const [beds, setBeds] = useState<Bed[]>(() => {
    const saved = localStorage.getItem('beds');
    return saved ? JSON.parse(saved) : initialBeds;
  });

  const [patients, setPatients] = useState<Patient[]>(() => {
    const saved = localStorage.getItem('patients');
    return saved ? JSON.parse(saved) : initialPatients;
  });

  const [appointmentRequests, setAppointmentRequests] = useState<AppointmentRequest[]>(() => {
    const saved = localStorage.getItem('appointment_requests');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('beds', JSON.stringify(beds));
  }, [beds]);

  useEffect(() => {
    localStorage.setItem('patients', JSON.stringify(patients));
  }, [patients]);

  useEffect(() => {
    localStorage.setItem('appointment_requests', JSON.stringify(appointmentRequests));
  }, [appointmentRequests]);

  const updateBedStatus = (id: string, status: BedStatus) => {
    setBeds(prev => prev.map(bed => {
      if (bed.id === id) {
        toast.success(`Bed ${bed.number} status updated to ${status}`);
        return { ...bed, status, lastUpdated: new Date().toISOString() };
      }
      return bed;
    }));
  };

  const addPatient = (name: string, department: Department, doctorId?: string) => {
    const prefix = department.substring(0, 3).toUpperCase();
    const count = patients.filter(p => p.department === department).length + 1;
    const token = `${prefix}-${count.toString().padStart(3, '0')}`;
    
    // Calculate wait time: 15 mins per waiting patient in same department
    const waitingCount = patients.filter(p => p.department === department && p.status === 'waiting').length;
    const estimatedWaitTime = (waitingCount + 1) * 15;

    const newPatient: Patient = {
      id: Date.now().toString(),
      name,
      token,
      department,
      status: 'waiting',
      estimatedWaitTime,
      createdAt: new Date().toISOString(),
      doctorId
    };
    
    setPatients(prev => [...prev, newPatient]);
    return token;
  };

  const requestAppointment = (patientId: string, patientName: string, doctorId: string, dept: Department) => {
    const newRequest: AppointmentRequest = {
      id: Date.now().toString(),
      patientId,
      patientName,
      doctorId,
      dept,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    setAppointmentRequests(prev => [...prev, newRequest]);
    toast.success(`Appointment request sent to ${doctors.find(d => d.id === doctorId)?.name}.`);
  };

  const handleAppointmentAction = (requestId: string, action: 'accept' | 'reject') => {
    setAppointmentRequests(prev => prev.map(req => {
      if (req.id === requestId) {
        if (action === 'accept') {
          const token = addPatient(req.patientName, req.dept, req.doctorId);
          toast.success(`Appointment Accepted. Token ${token} generated for ${req.patientName}`);
          return { ...req, status: 'accepted' };
        } else {
          toast.error(`Appointment Rejected for ${req.patientName}`);
          return { ...req, status: 'rejected' };
        }
      }
      return req;
    }));
  };

  const updatePatientStatus = (id: string, status: Patient['status']) => {
    setPatients(prev => prev.map(p => {
      if (p.id === id) {
        toast.success(`Patient ${p.token} status changed to ${status}`);
        return { ...p, status };
      }
      return p;
    }));
  };

  return (
    <HospitalContext.Provider value={{ 
      beds, 
      patients, 
      doctorsList: doctors,
      appointmentRequests,
      updateBedStatus, 
      addPatient, 
      updatePatientStatus,
      requestAppointment,
      handleAppointmentAction
    }}>
      {children}
    </HospitalContext.Provider>
  );
};

export const useHospital = () => {
  const context = useContext(HospitalContext);
  if (context === undefined) {
    throw new Error('useHospital must be used within a HospitalProvider');
  }
  return context;
};
