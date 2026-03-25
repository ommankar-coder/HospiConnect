import { useHospital } from '@/context/HospitalContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, BarChart, Bar } from 'recharts';
import { Users, BedDouble, AlertCircle, CheckCircle2, Clock } from 'lucide-react';

const AdminDashboard = () => {
  const { beds, patients } = useHospital();

  const totalBeds = beds.length;
  const occupiedBeds = beds.filter(b => b.status === 'occupied').length;
  const availableBeds = beds.filter(b => b.status === 'available').length;
  
  const totalPatients = patients.length;
  const waitingPatients = patients.filter(p => p.status === 'waiting').length;

  const deptData = ['General', 'ICU', 'Emergency', 'Surgery'].map(dept => ({
    name: dept,
    load: patients.filter(p => p.department === dept && p.status !== 'completed').length
  }));

  const mockTimeData = [
    { time: '08:00', patients: 12 },
    { time: '10:00', patients: 25 },
    { time: '12:00', patients: 45 },
    { time: '14:00', patients: 30 },
    { time: '16:00', patients: 50 },
    { time: '18:00', patients: 20 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100">Live Operations Dashboard</h2>
          <p className="text-muted-foreground mt-1">Real-time overview of hospital vitals</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="hover:shadow-lg transition-shadow bg-blue-50/50 border-blue-100 dark:bg-blue-900/10 dark:border-blue-800">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-blue-800 dark:text-blue-300">Total Bed Occupancy</CardTitle>
            <BedDouble className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-900 dark:text-blue-100">{occupiedBeds} / {totalBeds}</div>
            <p className="text-xs text-blue-600/80 mt-1">{Math.round((occupiedBeds/totalBeds)*100)}% Capacity</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow bg-green-50/50 border-green-100 dark:bg-green-900/10 dark:border-green-800">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-green-800">Available Beds</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-900">{availableBeds}</div>
            <p className="text-xs text-green-600/80 mt-1">Across all wards</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow bg-purple-50/50 border-purple-100 dark:bg-purple-900/10 dark:border-purple-800">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-purple-800">Total Patients</CardTitle>
            <Users className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-900">{totalPatients}</div>
            <p className="text-xs text-purple-600/80 mt-1">Registered today</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow bg-red-50/50 border-red-100 dark:bg-red-900/10 dark:border-red-800">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-red-800">Waiting Patients</CardTitle>
            <Clock className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-900">{waitingPatients}</div>
            <p className="text-xs text-red-600/80 mt-1">In OPD lobby</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg">Patient Flow</CardTitle>
            <CardDescription>Footfall over the last 12 hours</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mockTimeData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <XAxis dataKey="time" stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Line type="monotone" dataKey="patients" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, fill: '#3b82f6' }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="col-span-3 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg">Department Load</CardTitle>
            <CardDescription>Current active patients per department</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deptData} layout="vertical" margin={{ top: 0, right: 0, left: 20, bottom: 0 }}>
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} stroke="#6b7280" fontSize={12} />
                <Tooltip cursor={{ fill: '#f3f4f6' }} contentStyle={{ borderRadius: '8px', border: 'none' }} />
                <Bar dataKey="load" fill="#8b5cf6" radius={[0, 4, 4, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="shadow-sm border-l-4 border-l-red-500">
          <CardHeader>
            <div className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-red-500" />
              <CardTitle className="text-lg text-red-700">System Alerts</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {occupiedBeds > totalBeds * 0.8 && (
                <li className="flex items-start gap-3 bg-red-50 p-3 rounded-md">
                  <div className="w-2 h-2 mt-1.5 rounded-full bg-red-500 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-red-900 text-sm">High Bed Occupancy</p>
                    <p className="text-red-700 text-xs mt-0.5">Overall occupancy has crossed 80%. Prepare backup wards.</p>
                  </div>
                </li>
              )}
              {waitingPatients > 10 && (
                <li className="flex items-start gap-3 bg-yellow-50 p-3 rounded-md">
                  <div className="w-2 h-2 mt-1.5 rounded-full bg-yellow-500 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-yellow-900 text-sm">OPD Bottleneck</p>
                    <p className="text-yellow-700 text-xs mt-0.5">More than 10 patients waiting. Allocate additional doctors.</p>
                  </div>
                </li>
              )}
               {beds.filter(b => b.status === 'cleaning').length > 2 && (
                <li className="flex items-start gap-3 bg-blue-50 p-3 rounded-md">
                  <div className="w-2 h-2 mt-1.5 rounded-full bg-blue-500 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-blue-900 text-sm">Cleaning Backlog</p>
                    <p className="text-blue-700 text-xs mt-0.5">Multiple beds awaiting cleaning. Notify sanitation team.</p>
                  </div>
                </li>
              )}
              {occupiedBeds <= totalBeds * 0.8 && waitingPatients <= 10 && beds.filter(b=>b.status==='cleaning').length <= 2 && (
                  <p className="text-sm text-green-600 flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4"/> No critical alerts at this moment.
                  </p>
              )}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;
