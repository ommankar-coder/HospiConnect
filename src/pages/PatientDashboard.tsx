import { useHospital } from '@/context/HospitalContext';
import { useAuth } from '@/context/AuthContext';
import { useState, useMemo, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Clock, 
  Bell, 
  Ticket, 
  BedDouble, 
  Activity, 
  MapPin,
  CheckCircle2,
  Calendar,
  History,
  Info,
  ChevronRight,
  TrendingUp,
  Search,
  Stethoscope,
  Star,
  Hospital,
  AlertCircle
} from 'lucide-react';

import { cn } from '@/lib/utils';
import { Department } from '@/data/mockData';
import { toast } from 'react-hot-toast';

const PatientDashboard = () => {
  const { patients, beds, doctorsList, requestAppointment, appointmentRequests } = useHospital();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'status' | 'appointment' | 'info' | 'history'>('status');
  
  // Search state for doctors
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState<Department | 'All'>('All');

  // Reactively find the active token
  const myToken = useMemo(() => {
    return patients.find(p => p.name === user?.name || p.id === user?.id) || patients[patients.length - 1];
  }, [patients, user]);

  // Find active appointment request
  const myRequest = useMemo(() => {
    if (!user) return null;
    return appointmentRequests.find(req => req.patientId === user.id && req.status === 'pending');
  }, [appointmentRequests, user]);

  const isMyTurn = myToken?.status === 'consulting';

  const patientsAhead = useMemo(() => {
    if (!myToken) return 0;
    const deptPatients = patients.filter(p => p.department === myToken.department && p.status === 'waiting');
    const index = deptPatients.findIndex(p => p.id === myToken.id);
    return index === -1 ? 0 : index;
  }, [patients, myToken]);
  
  const currentServing = useMemo(() => {
    return patients.find(p => p.department === myToken?.department && p.status === 'consulting');
  }, [patients, myToken]);

  const nextUp = useMemo(() => {
    return patients.filter(p => p.department === myToken?.department && p.status === 'waiting').slice(0, 3);
  }, [patients, myToken]);

  const availableDeptBeds = useMemo(() => {
    return beds.filter(b => b.ward === myToken?.department && b.status === 'available').length;
  }, [beds, myToken]);

  const filteredDoctors = useMemo(() => {
    return doctorsList.filter(doc => {
      const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                             doc.hospital.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesDept = selectedDept === 'All' || doc.specialty === selectedDept;
      return matchesSearch && matchesDept;
    });
  }, [doctorsList, searchQuery, selectedDept]);

  const handleBookRequest = (docId: string, dept: Department) => {
    if (user?.id) {
      requestAppointment(user.id, user.name, docId, dept);
      toast.success("Request Sent! Redirecting to Status.");
      setTimeout(() => setActiveTab('status'), 1000);
    }
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-16 animate-in fade-in duration-700">
      {/* Tab Navigation */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="flex flex-col">
          <h2 className="text-3xl font-black text-slate-900 tracking-tighter">
            Patient Portal <span className="text-primary italic opacity-30 ml-1">Live</span>
          </h2>
          <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mt-1">Real-time sync active</p>
        </div>
        
        <div className="flex overflow-x-auto no-scrollbar bg-slate-100 p-1.5 rounded-2xl border border-slate-200/50 backdrop-blur-sm shadow-sm gap-1">
           {[
             { id: 'status', label: 'My Status', icon: Ticket },
             { id: 'appointment', label: 'Book Doctor', icon: Stethoscope },
             { id: 'info', label: 'Facilities', icon: Info },
             { id: 'history', label: 'History', icon: History }
           ].map(tab => (
             <button 
               key={tab.id}
               onClick={() => setActiveTab(tab.id as any)}
               className={cn(
                 "flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all whitespace-nowrap", 
                 activeTab === tab.id ? "bg-white text-primary shadow-lg" : "text-slate-500 hover:text-slate-700"
               )}
             >
               <tab.icon className="w-3.5 h-3.5" /> {tab.label}
             </button>
           ))}
        </div>
      </div>

      {activeTab === 'status' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in slide-in-from-bottom-4 duration-500">
          <div className="lg:col-span-2 space-y-8">
            {myRequest && (
              <Card className="border-2 border-dashed border-primary/30 bg-primary/5 rounded-[2.5rem] p-8 flex items-center justify-between gap-6 shadow-inner">
                 <div className="flex items-center gap-5">
                    <div className="h-14 w-14 bg-white rounded-2xl flex items-center justify-center shadow-lg animate-pulse">
                       <Clock className="h-7 w-7 text-primary" />
                    </div>
                    <div>
                        <p className="text-xs font-black uppercase tracking-widest text-primary mb-1">Appointment Status: PENDING</p>
                        <h4 className="text-lg font-bold text-slate-800 italic">Waiting for Doctor to accept request...</h4>
                    </div>
                 </div>
                 <AlertCircle className="h-6 w-6 text-primary opacity-30 hidden md:block" />
              </Card>
            )}

            <Card className={cn(
              "border-none shadow-2xl rounded-[3rem] overflow-hidden transition-all duration-700 relative",
              isMyTurn ? "bg-gradient-to-br from-green-500 to-green-600 ring-8 ring-green-100" : "bg-white border border-slate-50"
            )}>
              <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                 <Ticket className="w-64 h-64 rotate-12" />
              </div>

              <CardHeader className="pt-12 pb-6 px-10 relative z-10">
                  <div className="flex justify-between items-center">
                    <Badge variant="outline" className={cn(
                      "px-3 py-1 font-black uppercase tracking-widest text-[10px] border-none shadow-inner",
                      isMyTurn ? "bg-white/20 text-white" : "bg-indigo-50 text-indigo-700"
                    )}>
                      {myToken?.department || 'GENERAL'} UNIT
                    </Badge>
                  </div>
              </CardHeader>

              <CardContent className="px-10 pb-12 relative z-10 text-center">
                  <div className={cn(
                    "text-[8rem] md:text-[10rem] leading-none font-black font-mono tracking-tighter drop-shadow-2xl transition-all",
                    isMyTurn ? "text-white" : "text-slate-900"
                  )}>
                    {myToken?.token || '---'}
                  </div>
                  
                  <div className={cn(
                    "mt-8 p-8 w-full rounded-[2.5rem] flex flex-col md:flex-row items-center justify-between gap-8 border shadow-lg",
                    isMyTurn ? "bg-white/10 border-white/20" : "bg-slate-50 border-slate-100"
                  )}>
                      <div className="flex items-center gap-4 text-left">
                        <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center", isMyTurn ? "bg-white/20" : "bg-primary/10 text-primary")}>
                            <Clock className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Wait Time</p>
                            <p className="text-3xl font-black">{isMyTurn ? 'UR TURN' : `~${myToken?.estimatedWaitTime || 0}m`}</p>
                        </div>
                      </div>
                      <div className="flex flex-col items-center md:items-end">
                          <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Status</p>
                          <p className="text-xl font-black italic">{isMyTurn ? 'CONSULTING' : `${patientsAhead} In Queue`}</p>
                      </div>
                  </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card className="rounded-[2.5rem] bg-slate-900 text-white p-8 border border-white/5">
                   <h3 className="text-xs font-black uppercase tracking-widest text-slate-500 mb-4 italic">Serving Now</h3>
                   {currentServing ? (
                      <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10">
                         <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center font-mono font-black text-slate-900 shadow-lg">
                            {currentServing.token}
                         </div>
                         <div>
                            <p className="text-sm font-black text-white">{currentServing.name}</p>
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">{currentServing.department}</p>
                         </div>
                      </div>
                   ) : <p className="text-slate-600 italic py-4 text-sm font-bold">System scanning for next patient...</p>}
                </Card>
                <Card className="rounded-[2.5rem] bg-white border border-slate-100 p-8 shadow-inner">
                   <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4 italic">Upcoming Slot</h3>
                   <div className="space-y-3">
                      {nextUp.map((p, i) => (
                        <div key={i} className="flex justify-between items-center bg-slate-50 p-4 rounded-2xl border border-slate-100/50">
                           <span className="font-mono font-black text-slate-900 text-lg">{p.token}</span>
                           <Badge variant="ghost" className="text-[9px] uppercase font-black tracking-widest text-slate-400">Next {i+1}</Badge>
                        </div>
                      ))}
                      {nextUp.length === 0 && <p className="py-4 text-slate-300 italic text-center font-medium">Queue is clear</p>}
                   </div>
                </Card>
            </div>
          </div>

          <div className="space-y-8">
            <Card className="rounded-[2.5rem] bg-primary text-white p-10 space-y-6 relative overflow-hidden group shadow-2xl shadow-primary/20">
               <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:scale-125 transition-transform"><Bell className="h-16 w-16" /></div>
               <p className="text-xl font-black leading-tight">Your health is synced. Please stay alert!</p>
               <div className="pt-6 border-t border-white/10 text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4" /> Real-time Alert Active
               </div>
            </Card>
            <Card className="rounded-[2.5rem] bg-white p-10 text-center border border-slate-100 shadow-xl shadow-slate-200/40 group hover:border-primary/20 transition-all">
               <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-inner group-hover:rotate-6 transition-transform">
                  <BedDouble className="h-10 w-10" />
               </div>
               <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">Ward Openings</p>
               <p className="text-6xl font-black text-slate-900 tracking-tighter">{availableDeptBeds}</p>
               <p className="text-[11px] font-bold text-slate-400 mt-2 uppercase tracking-tighter italic">Total Available in {myToken?.department || 'General'}</p>
            </Card>
          </div>
        </div>
      )}

      {activeTab === 'appointment' && (
        <div className="animate-in slide-in-from-right-4 duration-500 space-y-8">
           <div className="bg-white p-10 rounded-[3rem] shadow-2xl border border-slate-100 space-y-8">
              <div className="flex flex-col md:flex-row gap-8 items-start md:items-center justify-between">
                 <div className="relative w-full md:w-1/2">
                    <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <Input 
                      className="pl-14 h-16 rounded-[1.8rem] border-slate-100 focus:ring-primary bg-slate-50 text-base font-bold"
                      placeholder="Doctor Name, Specialty, or Hospital..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                 </div>
                 <div className="flex gap-2 p-1 bg-slate-50 rounded-2xl overflow-x-auto no-scrollbar w-full md:w-auto">
                    {['All', 'General', 'Cardiology', 'Pediatrics', 'Surgery', 'Emergency'].map(dept => (
                      <button
                        key={dept}
                        onClick={() => setSelectedDept(dept as any)}
                        className={cn(
                          "px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-all",
                          selectedDept === dept ? "bg-slate-900 text-white shadow-xl" : "text-slate-500 hover:text-slate-900 hover:bg-white"
                        )}
                      >
                        {dept}
                      </button>
                    ))}
                 </div>
              </div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredDoctors.map(doc => (
                <Card key={doc.id} className="border-none shadow-xl rounded-[2.5rem] overflow-hidden group hover:scale-[1.03] hover:shadow-2xl transition-all bg-white border border-slate-50">
                  <div className="bg-slate-50 p-10 pb-12 relative overflow-hidden">
                     <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-10 -mt-10 blur-xl" />
                     <Badge className={cn("absolute top-8 right-8 font-black uppercase text-[10px] tracking-widest px-3 py-1", doc.available ? "bg-green-500" : "bg-slate-400")}>
                        {doc.available ? 'Available' : 'Busy'}
                     </Badge>
                     <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-lg mb-6 group-hover:scale-110 transition-transform">
                        <Stethoscope className="h-8 w-8 text-primary shadow-primary/20" />
                     </div>
                     <h3 className="text-2xl font-black text-slate-900 tracking-tight">{doc.name}</h3>
                     <p className="text-xs font-black uppercase tracking-[0.2em] text-primary mt-2 flex items-center gap-2">
                        <Activity className="h-3.5 w-3.5" /> {doc.specialty} Specialist
                     </p>
                  </div>
                  <CardContent className="p-10 space-y-8">
                     <div className="space-y-4">
                        <div className="flex items-center gap-4 text-slate-500">
                           <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center border border-slate-100">
                              <Hospital className="h-4 w-4 text-slate-400" />
                           </div>
                           <span className="text-[11px] font-black uppercase tracking-widest leading-none">{doc.hospital}</span>
                        </div>
                        <div className="flex items-center justify-between bg-slate-50/50 p-4 rounded-2xl">
                           <div className="flex items-center gap-1.5 text-yellow-500 font-black text-sm">
                              <Star className="h-4 w-4 fill-yellow-500" /> {doc.rating}
                           </div>
                           <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 flex items-center gap-2">
                              <Clock className="w-3.5 h-3.5 text-primary" /> Next: {doc.nextSlot}
                           </div>
                        </div>
                     </div>
                     <Button 
                       className="w-full h-16 rounded-[2rem] font-black shadow-xl shadow-primary/10 transition-all text-sm uppercase tracking-widest"
                       disabled={!doc.available}
                       onClick={() => handleBookRequest(doc.id, doc.specialty)}
                     >
                       {doc.available ? 'REQUEST BOOKING' : 'DOCTOR UNAVAILABLE'}
                     </Button>
                  </CardContent>
                </Card>
              ))}
           </div>
        </div>
      )}

      {activeTab === 'info' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 animate-in slide-in-from-right-4 duration-500">
           <Card className="rounded-[3rem] border-none shadow-2xl p-10 bg-white">
              <h3 className="mb-8 flex items-center gap-3 text-2xl font-black italic text-slate-900">
                <Info className="text-primary w-6 h-6 shadow-primary/20" /> Facility Map
              </h3>
              <div className="space-y-4">
                 {[
                   { t: "Pharmacy Intake", d: "Block A - Ground Floor", l: "OPEN 24/7" },
                   { t: "Emergency Exit", d: "Entrance 3 North Side", l: "SECURE" },
                   { t: "Guest WiFi", d: "ID: Hospi_Guest_Free", l: "FREE" }
                 ].map((item, i) => (
                   <div key={i} className="flex justify-between items-center p-6 bg-slate-50 rounded-[2rem] hover:bg-slate-100 transition-all border border-slate-100 active:scale-[0.98]">
                      <div>
                        <p className="text-[9px] font-black uppercase text-slate-400 tracking-widest mb-1">{item.t}</p>
                        <p className="text-base font-black text-slate-800">{item.d}</p>
                      </div>
                      <Badge className="bg-slate-200 text-slate-600 border-none font-bold text-[8px] uppercase">{item.l}</Badge>
                   </div>
                 ))}
              </div>
           </Card>
           <div className="space-y-10">
              <Card className="rounded-[3rem] bg-indigo-900 text-white p-10 shadow-2xl shadow-indigo-900/20 relative overflow-hidden group">
                <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/5 rounded-full blur-3xl group-hover:bg-white/10 transition-all" />
                <TrendingUp className="h-12 w-12 text-primary mb-6 animate-pulse" />
                <h3 className="text-3xl font-black italic mb-3 tracking-tighter">Capacity Index</h3>
                <p className="text-indigo-200 text-sm font-medium mb-8 leading-relaxed">System is currently operating under moderate traffic across all sectors.</p>
                <div className="bg-white/5 p-8 rounded-[2rem] border border-white/10 space-y-6">
                   <div className="flex justify-between items-end">
                      <div>
                         <p className="text-[10px] font-black uppercase text-indigo-400 tracking-widest mb-1">Total System Load</p>
                         <p className="text-4xl font-black">72.4<span className="text-sm opacity-50 ml-1">%</span></p>
                      </div>
                      <Badge className="bg-yellow-500/20 text-yellow-500 border border-yellow-500/30 uppercase text-[9px] font-black tracking-widest py-1.5">Moderate Peak</Badge>
                   </div>
                   <div className="h-3 w-full bg-indigo-950 rounded-full overflow-hidden shadow-inner">
                      <div className="h-full bg-gradient-to-r from-primary to-blue-400 w-[72%] shadow-[0_0_15px_rgba(59,130,246,0.3)]" />
                   </div>
                </div>
              </Card>
           </div>
        </div>
      )}

      {activeTab === 'history' && (
        <Card className="max-w-3xl mx-auto rounded-[3.5rem] border-none shadow-2xl p-12 bg-white animate-in zoom-in-95 duration-500 border border-slate-50">
           <div className="text-center mb-12">
              <div className="w-24 h-24 bg-indigo-50 rounded-[2.5rem] flex items-center justify-center mx-auto mb-6 shadow-inner border-b-4 border-indigo-100/50">
                 <History className="h-12 w-12 text-indigo-500" />
              </div>
              <h3 className="text-3xl font-black text-slate-900 italic tracking-tight">Active Sessions History</h3>
              <p className="text-sm font-bold text-slate-400 mt-2 uppercase tracking-[0.2em] opacity-60">Your recent hospital record logs</p>
           </div>
           
           <div className="space-y-6">
              {patients.filter(p => p.name === user?.name && p.status === 'completed').length > 0 ? (
                patients.filter(p => p.name === user?.name && p.status === 'completed').map((h, i) => (
                  <div key={i} className="flex items-center justify-between p-8 bg-slate-50/50 rounded-[2.5rem] border border-slate-100 hover:shadow-xl transition-all cursor-default">
                    <div className="flex items-center gap-8">
                        <div className="text-center bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
                          <Calendar className="w-5 h-5 text-indigo-500 mx-auto mb-1" />
                          <p className="text-[10px] font-black uppercase text-slate-400">Mar 26</p>
                        </div>
                        <div className="w-px h-12 bg-slate-200" />
                        <div>
                          <p className="text-[11px] font-black uppercase text-primary tracking-widest leading-none mb-1">{h.department}</p>
                          <p className="text-2xl font-black text-slate-900 italic tracking-tighter">{h.token}</p>
                        </div>
                    </div>
                    <div className="flex flex-col items-end">
                       <Badge className="bg-green-100 text-green-700 font-black text-[10px] uppercase border-none px-4 py-1.5 rounded-full mb-1">Completed</Badge>
                       <p className="text-[10px] font-bold text-slate-400 italic">Consultation Success</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-20 text-center space-y-4 pt-10">
                   <AlertCircle className="h-12 w-12 text-slate-200 mx-auto" />
                   <p className="text-slate-400 italic font-black uppercase tracking-widest text-sm">No historical records found for your account.</p>
                </div>
              )}
           </div>
        </Card>
      )}
    </div>
  );
};

export default PatientDashboard;
