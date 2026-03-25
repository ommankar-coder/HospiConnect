import { useState } from 'react';
import { useHospital } from '@/context/HospitalContext';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Department } from '@/data/mockData';
import { Clock, UserPlus, FileText, Stethoscope } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const QueueDisplay = () => {
  const { patients, addPatient, updatePatientStatus } = useHospital();
  
  const [newPatientName, setNewPatientName] = useState('');
  const [selectedDept, setSelectedDept] = useState<Department>('General');

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPatientName.trim()) return;
    addPatient(newPatientName, selectedDept);
    setNewPatientName('');
  };

  const activePatients = patients.filter(p => p.status !== 'completed');

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      
      {/* Registration Section */}
      <Card className="lg:col-span-1 shadow-md bg-white flex flex-col h-fit sticky top-8">
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-xl font-bold flex items-center gap-2 text-primary"><UserPlus className="h-5 w-5" /> New Registration</h3>
          <p className="text-sm text-gray-500 mt-1">Generate a digital token instantly</p>
        </div>
        <CardContent className="p-6">
          <form onSubmit={handleRegister} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="patientName" className="text-gray-700 font-medium">Patient Full Name</Label>
              <Input 
                id="patientName"
                placeholder="e.g. John Doe" 
                value={newPatientName}
                onChange={(e) => setNewPatientName(e.target.value)}
                className="h-11 border-gray-200 focus:border-primary focus:ring-primary shadow-sm"
              />
            </div>
            
            <div className="space-y-2">
              <Label className="text-gray-700 font-medium">Department</Label>
              <div className="grid grid-cols-2 gap-3">
                {['General', 'Emergency', 'ICU', 'Surgery'].map(dept => (
                  <button
                    key={dept}
                    type="button"
                    onClick={() => setSelectedDept(dept as Department)}
                    className={`h-10 rounded-md text-sm border font-medium transition-all ${selectedDept === dept ? 'bg-primary text-white border-primary shadow-sm' : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'}`}
                  >
                    {dept}
                  </button>
                ))}
              </div>
            </div>

            <Button type="submit" className="w-full h-11 text-base font-semibold shadow-md" disabled={!newPatientName.trim()}>
              Generate Token & SMS
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Display Section */}
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-xl p-8 shadow-xl relative overflow-hidden flex justify-between items-center text-white">
           <div className="z-10 relative">
             <h2 className="text-3xl font-extrabold tracking-tight">Active Tokens</h2>
             <p className="text-slate-300 mt-2 text-lg">Please wait for your token number to be announced</p>
           </div>
           <Clock className="h-20 w-20 text-white/10 absolute right-8 top-1/2 -translate-y-1/2 z-0" />
        </div>

        <div className="grid gap-4 md:grid-cols-2 text-white">
          <AnimatePresence>
            {activePatients.slice(0, 8).map((patient, idx) => (
              <motion.div
                key={patient.id}
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
              >
                <div className={`p-5 rounded-xl border flex justify-between items-center shadow-md transition-colors ${patient.status === 'consulting' ? 'bg-gradient-to-br from-green-500 to-green-600 border-transparent shadow-green-500/20' : 'bg-white border-gray-100 text-gray-800'}`}>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className={`text-2xl font-black font-mono tracking-wider ${patient.status === 'consulting' ? 'text-white' : 'text-primary'}`}>
                        {patient.token}
                      </h4>
                      {patient.status === 'consulting' && (
                        <Badge variant="outline" className="bg-white/20 border-white/30 text-white animate-pulse uppercase tracking-wider text-[10px]">Now Serving</Badge>
                      )}
                    </div>
                    <p className={`text-sm font-medium flex items-center gap-1.5 ${patient.status === 'consulting' ? 'text-green-50' : 'text-gray-500'}`}>
                      <FileText className="w-4 h-4" /> {patient.department} Dept.
                    </p>
                    <p className={`text-sm mt-1 flex items-center gap-1.5 ${patient.status === 'consulting' ? 'text-white font-semibold' : 'text-gray-700'}`}>
                      {patient.name}
                    </p>
                  </div>

                  <div className="flex flex-col items-end gap-3 text-right">
                     {patient.status === 'waiting' && (
                       <div className="bg-gray-50 border px-3 py-1.5 rounded-lg flex flex-col items-center">
                         <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wide">Est. Wait</span>
                         <span className="text-lg font-bold text-red-500">~{patient.estimatedWaitTime} <span className="text-xs">min</span></span>
                       </div>
                     )}

                    {/* Admin Actions (Hidden in real display, visible for demo) */}
                     <div className="flex gap-2">
                       {patient.status === 'waiting' && (
                         <Button variant="secondary" className="h-8 text-[11px] bg-indigo-50 text-indigo-700 hover:bg-indigo-100 shadow-none border border-indigo-100" onClick={() => updatePatientStatus(patient.id, 'consulting')}>
                           <Stethoscope className="w-3 h-3 mr-1" /> Call In
                         </Button>
                       )}
                       {patient.status === 'consulting' && (
                         <Button variant="secondary" className="h-8 text-[11px] bg-white text-green-700 hover:bg-green-50 border-none px-3" onClick={() => updatePatientStatus(patient.id, 'completed')}>
                           Complete
                         </Button>
                       )}
                     </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {activePatients.length === 0 && (
            <div className="col-span-full py-12 text-center text-gray-500 bg-white border border-gray-100 rounded-xl shadow-sm">
              <UserPlus className="h-10 w-10 mx-auto text-gray-300 mb-3" />
              <p className="text-lg font-medium">No patients currently in queue</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default QueueDisplay;
