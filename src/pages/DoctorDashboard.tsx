import { useHospital } from '@/context/HospitalContext';
import { useAuth } from '@/context/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Users, 
  Stethoscope, 
  Clock, 
  CheckCircle2, 
  XCircle,
  Activity,
  UserCheck,
  CalendarCheck2
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useMemo } from 'react';

const DoctorDashboard = () => {
  const { appointmentRequests, handleAppointmentAction, patients, updatePatientStatus } = useHospital();
  const { user } = useAuth();
  
  // Simulated Doctor matching based on user name (since we're using mock auth)
  // In real app, user object would contain doctorId
  const myRequests = useMemo(() => {
    return appointmentRequests.filter(req => req.status === 'pending');
  }, [appointmentRequests]);

  const activePatients = useMemo(() => {
    return patients.filter(p => p.status === 'consulting');
  }, [patients]);

  const waitingPatients = useMemo(() => {
    return patients.filter(p => p.status === 'waiting');
  }, [patients]);

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tighter">
            Clinical Hub <span className="text-primary italic opacity-50 ml-2">/ {user?.name}</span>
          </h2>
          <p className="text-slate-500 font-bold text-xs uppercase tracking-widest mt-1">Ready for consultations • Live Status</p>
        </div>
        <div className="flex items-center gap-6">
           <div className="text-right">
              <p className="text-[10px] font-black uppercase text-slate-400">Current Queue</p>
              <p className="text-2xl font-black text-slate-900">{waitingPatients.length}</p>
           </div>
           <div className="w-px h-10 bg-slate-100" />
           <div className="text-right">
              <p className="text-[10px] font-black uppercase text-slate-400">New Requests</p>
              <p className="text-2xl font-black text-primary">{myRequests.length}</p>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Pending Requests */}
        <div className="lg:col-span-2 space-y-6">
           <div className="flex items-center gap-2 mb-2">
              <CalendarCheck2 className="h-5 w-5 text-primary" />
              <h3 className="text-xl font-black text-slate-800">New Appointment Requests</h3>
              <Badge className="bg-primary/10 text-primary border-none">{myRequests.length}</Badge>
           </div>

           <div className="grid grid-cols-1 gap-4">
              {myRequests.map(req => (
                <Card key={req.id} className="border-none shadow-xl rounded-3xl overflow-hidden bg-white hover:shadow-2xl transition-all border border-slate-50">
                   <CardContent className="p-6 flex flex-col md:flex-row items-center justify-between gap-6">
                      <div className="flex items-center gap-5">
                         <div className="h-14 w-14 rounded-2xl bg-slate-50 flex items-center justify-center border border-slate-100 shadow-inner">
                            <Users className="h-7 w-7 text-slate-400" />
                         </div>
                         <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Incoming Request</p>
                            <h4 className="text-lg font-black text-slate-900">{req.patientName}</h4>
                            <div className="flex items-center gap-3 mt-1">
                               <span className="text-[10px] font-black text-primary bg-primary/5 px-2 py-0.5 rounded-lg border border-primary/10 uppercase">{req.dept}</span>
                               <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1">
                                  <Clock className="w-3 h-3" /> {new Date(req.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                               </span>
                            </div>
                         </div>
                      </div>

                      <div className="flex items-center gap-3 w-full md:w-auto">
                         <Button 
                           onClick={() => handleAppointmentAction(req.id, 'accept')}
                           className="flex-1 md:flex-none bg-green-600 hover:bg-green-700 h-12 px-8 rounded-2xl font-black gap-2 shadow-lg shadow-green-100"
                         >
                            <CheckCircle2 className="h-4 w-4" /> ACCEPT
                         </Button>
                         <Button 
                           onClick={() => handleAppointmentAction(req.id, 'reject')}
                           variant="outline"
                           className="flex-1 md:flex-none h-12 px-8 rounded-2xl border-slate-100 font-bold hover:bg-red-50 hover:text-red-500 hover:border-red-100 transition-all"
                         >
                            <XCircle className="h-4 w-4" /> REJECT
                         </Button>
                      </div>
                   </CardContent>
                </Card>
              ))}
              {myRequests.length === 0 && (
                <div className="p-16 text-center bg-white rounded-[3rem] border border-dashed border-slate-100">
                   <Users className="h-12 w-12 mx-auto text-slate-200 mb-4" />
                   <p className="font-bold text-slate-400">All caught up! No active requests.</p>
                </div>
              )}
           </div>
        </div>

        {/* Sidebar Status */}
        <div className="space-y-8">
           <Card className="rounded-[2.5rem] bg-slate-900 text-white p-8 space-y-6 relative overflow-hidden group border-none shadow-2xl">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
                 <Activity className="h-20 w-20 text-white" />
              </div>
              <div>
                 <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest mb-2 italic">Now Consulting</p>
                 {activePatients.length > 0 ? (
                    <div className="space-y-4">
                       <p className="text-3xl font-black text-white">{activePatients[0].name}</p>
                       <div className="flex items-center gap-3">
                          <span className="bg-primary px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest">{activePatients[0].token}</span>
                          <span className="text-[10px] font-medium text-slate-400 uppercase italic flex items-center gap-1.5 animate-pulse">
                             <div className="w-1.5 h-1.5 rounded-full bg-green-500" /> Currently In Room
                          </span>
                       </div>
                    </div>
                 ) : (
                    <p className="text-slate-500 italic font-medium">No patient in cabin currently</p>
                 )}
              </div>
              <div className="pt-6 border-t border-white/5">
                 <Button 
                   className="w-full h-14 bg-white text-slate-900 font-black rounded-2xl hover:bg-slate-100 shadow-xl"
                   onClick={() => activePatients[0] && updatePatientStatus(activePatients[0].id, 'completed')}
                   disabled={activePatients.length === 0}
                 >
                    MARK CONSULTATION DONE
                 </Button>
              </div>
           </Card>

           <Card className="rounded-[2.5rem] bg-white border border-slate-100 p-8 text-center space-y-4 shadow-xl shadow-slate-200/40">
              <div className="h-16 w-16 bg-blue-50 text-blue-600 rounded-[1.8rem] flex items-center justify-center mx-auto mb-2">
                 <UserCheck className="h-8 w-8" />
              </div>
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-400">Daily Activity</h3>
              <p className="text-4xl font-black text-slate-900">12<span className="text-sm italic opacity-50 ml-1">Served</span></p>
              <div className="pt-4 border-t border-slate-50 flex items-center justify-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-green-500" />
                 <span className="text-[10px] font-black uppercase text-slate-400">Online & Active</span>
              </div>
           </Card>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
