import { useState } from 'react';
import { useHospital } from '@/context/HospitalContext';
import { useAuth } from '@/context/AuthContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { BedStatus, Department } from '@/data/mockData';
import { 
  BedDouble, 
  Sparkles, 
  UserCheck, 
  Users, 
  Stethoscope, 
  PlusCircle,
  XCircle,
  LayoutGrid
} from 'lucide-react';
import { cn } from '@/lib/utils';

const StaffDashboard = () => {
  const { beds, updateBedStatus, patients, addPatient, updatePatientStatus } = useHospital();
  const { user } = useAuth();
  
  const [view, setView] = useState<'beds' | 'queue'>('beds');
  const [bedFilter, setBedFilter] = useState<string>('All');
  const [newPatientName, setNewPatientName] = useState('');
  const [selectedDept, setSelectedDept] = useState<Department>('General');

  const filteredBeds = beds.filter(b => bedFilter === 'All' || b.ward === bedFilter);
  const activePatients = patients.filter(p => p.status !== 'completed');

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPatientName.trim()) return;
    addPatient(newPatientName, selectedDept);
    setNewPatientName('');
  };

  const StatusIcon = ({ status }: { status: BedStatus }) => {
    switch (status) {
      case 'occupied': return <UserCheck className="h-5 w-5 text-red-600" />;
      case 'available': return <BedDouble className="h-5 w-5 text-green-600" />;
      case 'cleaning': return <Sparkles className="h-5 w-5 text-blue-600" />;
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header with quick toggle */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
        <div>
          <h2 className="text-3xl font-black tracking-tighter text-slate-900">
            Station Control <span className="text-primary italic opacity-50 ml-2">#{user?.role}</span>
          </h2>
          <p className="text-slate-500 font-bold text-sm tracking-wide uppercase mt-1">Hospital Operations & Rapid Response</p>
        </div>
        
        <div className="flex bg-slate-100/80 p-1.5 rounded-2xl border border-slate-200/50 backdrop-blur-sm">
           <button 
             onClick={() => setView('beds')}
             className={cn(
               "flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all", 
               view === 'beds' ? "bg-white text-primary shadow-lg shadow-primary/10" : "text-slate-400 hover:text-slate-600"
             )}
           >
             <LayoutGrid className="w-4 h-4" /> Bed Command
           </button>
           <button 
             onClick={() => setView('queue')}
             className={cn(
               "flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all", 
               view === 'queue' ? "bg-white text-primary shadow-lg shadow-primary/10" : "text-slate-400 hover:text-slate-600"
             )}
           >
             <Users className="w-4 h-4" /> OPD Token Desk
           </button>
        </div>
      </div>

      {view === 'beds' ? (
        <div className="space-y-6">
          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            {['All', 'General', 'ICU', 'Emergency', 'Surgery'].map(dept => (
              <button
                key={dept}
                onClick={() => setBedFilter(dept)}
                className={cn(
                  "px-5 py-2 rounded-xl text-xs font-bold transition-all border-2",
                  bedFilter === dept 
                    ? "bg-slate-900 text-white border-slate-900 shadow-xl" 
                    : "bg-white text-slate-500 border-slate-100 hover:border-slate-300"
                )}
              >
                {dept}
              </button>
            ))}
          </div>

          {/* Bed Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredBeds.map(bed => (
              <Card 
                key={bed.id} 
                className={cn(
                  "group relative overflow-hidden border-none shadow-xl rounded-[2rem] transition-all hover:scale-[1.03]",
                  bed.status === 'occupied' ? "bg-red-50/50" : 
                  bed.status === 'available' ? "bg-green-50/50" : "bg-blue-50/50"
                )}
              >
                <CardContent className="p-8">
                    <div className="flex justify-between items-start mb-6">
                      <div className={cn(
                        "w-12 h-12 rounded-2xl flex items-center justify-center shadow-inner",
                        bed.status === 'occupied' ? "bg-red-100" : 
                        bed.status === 'available' ? "bg-green-100" : "bg-blue-100"
                      )}>
                        <StatusIcon status={bed.status} />
                      </div>
                      <Badge className={cn(
                        "uppercase text-[9px] font-black tracking-widest px-2",
                        bed.status === 'occupied' ? "bg-red-500" : 
                        bed.status === 'available' ? "bg-green-500" : "bg-blue-500"
                      )}>{bed.status}</Badge>
                    </div>
                    
                    <div className="space-y-1">
                      <h3 className="text-2xl font-black text-slate-800">{bed.number}</h3>
                      <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">{bed.ward} Unit</p>
                    </div>

                    <div className="mt-6 pt-6 border-t border-slate-200/50 space-y-3">
                      {bed.status === 'occupied' ? (
                        <>
                            <div className="bg-white/60 p-3 rounded-xl border border-red-100/50 mb-4">
                              <p className="text-[9px] font-black uppercase text-red-500 mb-1">Current Patient</p>
                              <p className="text-sm font-bold text-slate-700">{bed.patientName || 'Unknown Patient'}</p>
                            </div>
                            <Button 
                              className="w-full bg-red-600 hover:bg-red-700 text-white rounded-xl h-12 font-black shadow-lg shadow-red-200"
                              onClick={() => updateBedStatus(bed.id, 'cleaning')}
                            >
                              DISCHARGE
                            </Button>
                        </>
                      ) : bed.status === 'available' ? (
                        <Button 
                          className="w-full bg-green-600 hover:bg-green-700 text-white rounded-xl h-12 font-black shadow-lg shadow-green-200"
                          onClick={() => updateBedStatus(bed.id, 'occupied')}
                        >
                          ADMIT PATIENT
                        </Button>
                      ) : (
                        <Button 
                          className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl h-12 font-black shadow-lg shadow-blue-200"
                          onClick={() => updateBedStatus(bed.id, 'available')}
                        >
                          MARK AS READY
                        </Button>
                      )}
                    </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Registration Side */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="border-none shadow-2xl rounded-[2.5rem] bg-slate-900 text-white overflow-hidden sticky top-8">
              <CardHeader className="pt-10 pb-4">
                <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center mb-4">
                  <PlusCircle className="h-6 w-6" />
                </div>
                <CardTitle className="text-2xl font-black">Token Desk</CardTitle>
                <CardDescription className="text-slate-400 font-bold">New patient intake session</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6 pb-10">
                <form onSubmit={handleRegister} className="space-y-5">
                  <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Patient Full Name</Label>
                      <Input 
                        value={newPatientName}
                        onChange={(e) => setNewPatientName(e.target.value)}
                        placeholder="Enter Name"
                        className="bg-white/5 border-white/10 text-white h-12 rounded-xl focus:ring-primary"
                      />
                  </div>
                  <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Department</Label>
                      <div className="grid grid-cols-2 gap-2">
                        {['General', 'ICU', 'Emergency', 'Surgery'].map(dept => (
                          <button
                            key={dept}
                            type="button"
                            onClick={() => setSelectedDept(dept as Department)}
                            className={cn(
                              "py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all",
                              selectedDept === dept ? "bg-primary border-primary text-white shadow-lg shadow-primary/20" : "bg-white/5 border-white/10 text-slate-400 hover:bg-white/10"
                            )}
                          >
                            {dept}
                          </button>
                        ))}
                      </div>
                  </div>
                  <Button type="submit" className="w-full h-14 rounded-2xl bg-white text-slate-900 hover:bg-slate-100 font-black shadow-xl mt-4">
                    ISSUE TOKEN
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Queue List Side */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between mb-2">
                <h3 className="text-xl font-black text-slate-800">Live Traffic</h3>
                <div className="flex gap-2">
                  <Badge className="bg-slate-100 text-slate-600 border-none font-bold">{activePatients.length} Waiting</Badge>
                </div>
            </div>

            <div className="space-y-4">
              {activePatients.map(p => (
                <Card 
                  key={p.id} 
                  className={cn(
                    "group border-none shadow-lg rounded-[2rem] transition-all hover:shadow-2xl overflow-hidden",
                    p.status === 'consulting' ? "bg-gradient-to-r from-green-50 to-white border-l-8 border-l-green-500" : "bg-white"
                  )}
                >
                  <CardContent className="p-6 flex flex-col sm:flex-row items-center justify-between gap-6">
                      <div className="flex items-center gap-6">
                        <div className={cn(
                          "w-20 h-20 rounded-[1.8rem] flex flex-col items-center justify-center font-mono text-xl font-black shadow-inner shadow-slate-900/5",
                          p.status === 'consulting' ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-800"
                        )}>
                            <span className="text-[10px] opacity-40 -mb-1 lowercase">tkn</span>
                            {p.token}
                        </div>
                        <div>
                            <h4 className="text-lg font-black text-slate-900">{p.name}</h4>
                            <div className="flex items-center gap-3 mt-1">
                              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-2 py-0.5 bg-slate-50 rounded-md border border-slate-100">{p.department}</span>
                              {p.status === 'consulting' && (
                                  <span className="text-[9px] font-black uppercase tracking-widest text-green-600 animate-pulse">● Currently In</span>
                              )}
                            </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 w-full sm:w-auto">
                        {p.status === 'waiting' ? (
                          <Button 
                            onClick={() => updatePatientStatus(p.id, 'consulting')}
                            className="w-full sm:w-auto bg-primary hover:bg-primary/90 rounded-2xl px-8 h-12 font-black gap-2 shadow-lg shadow-primary/20"
                          >
                            <Stethoscope className="w-4 h-4" /> CALL PATIENT
                          </Button>
                        ) : (
                          <Button 
                            onClick={() => updatePatientStatus(p.id, 'completed')}
                            variant="outline"
                            className="w-full sm:w-auto border-2 border-green-500 text-green-600 hover:bg-green-50 rounded-2xl px-10 h-12 font-black"
                          >
                            DONE
                          </Button>
                        )}
                        <Button variant="ghost" className="h-12 w-12 rounded-2xl flex items-center justify-center text-slate-300 hover:text-red-500">
                            <XCircle className="w-5 h-5" />
                        </Button>
                      </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StaffDashboard;
