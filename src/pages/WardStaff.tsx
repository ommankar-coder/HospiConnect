import { useState } from 'react';
import { useHospital } from '@/context/HospitalContext';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BedStatus } from '@/data/mockData';
import { BedDouble, Sparkles, UserCheck } from 'lucide-react';
import { cn } from '@/lib/utils';

const WardStaff = () => {
  const { beds, updateBedStatus } = useHospital();
  const [filter, setFilter] = useState<'All' | 'General' | 'ICU' | 'Emergency' | 'Surgery'>('All');

  const filteredBeds = beds.filter(b => filter === 'All' || b.ward === filter);

  const StatusIcon = ({ status }: { status: BedStatus }) => {
    switch (status) {
      case 'occupied': return <UserCheck className="h-5 w-5 text-red-600" />;
      case 'available': return <BedDouble className="h-5 w-5 text-green-600" />;
      case 'cleaning': return <Sparkles className="h-5 w-5 text-blue-600" />;
    }
  };

  const statusColors = {
    occupied: 'border-red-200 bg-red-50/50',
    available: 'border-green-200 bg-green-50/50',
    cleaning: 'border-blue-200 bg-blue-50/50'
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">Ward Operations</h2>
          <p className="text-muted-foreground mt-1 text-sm md:text-base">Tap a bed to update its status directly.</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {['All', 'General', 'ICU', 'Emergency', 'Surgery'].map(ward => (
            <button
              key={ward}
              onClick={() => setFilter(ward as any)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-colors border",
                filter === ward ? "bg-primary text-white border-primary shadow-sm" : "bg-white text-gray-700 hover:bg-gray-100"
              )}
            >
              {ward}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {filteredBeds.map(bed => (
          <Card 
            key={bed.id} 
            className={cn(
              "overflow-hidden cursor-pointer transition-all hover:scale-105 hover:shadow-md",
              statusColors[bed.status]
            )}
            style={{ touchAction: 'manipulation' }}
            onClick={() => {
              const nextStatus = 
                bed.status === 'occupied' ? 'cleaning' : 
                bed.status === 'cleaning' ? 'available' : 'occupied';
              updateBedStatus(bed.id, nextStatus as BedStatus);
            }}
          >
            <CardContent className="p-4 flex flex-col items-center justify-center min-h-[140px] relative">
              <div className="absolute top-2 right-2">
                 <Badge variant="outline" className={cn(
                   "text-[10px] px-1.5 py-0 border-none",
                   bed.status === 'occupied' ? "bg-red-100 text-red-800" :
                   bed.status === 'available' ? "bg-green-100 text-green-800" :
                   "bg-blue-100 text-blue-800"
                 )}>
                   {bed.status}
                 </Badge>
              </div>

              <div className={cn(
                "w-12 h-12 rounded-full flex items-center justify-center mb-3 shadow-inner",
                bed.status === 'occupied' ? "bg-red-100" :
                bed.status === 'available' ? "bg-green-100" : "bg-blue-100"
              )}>
                <StatusIcon status={bed.status} />
              </div>
              
              <h3 className="text-lg font-bold text-gray-800">{bed.number}</h3>
              <p className="text-xs text-gray-500 font-medium tracking-wide uppercase">{bed.ward}</p>
              
              {bed.patientName && bed.status === 'occupied' && (
                <p className="text-xs text-red-700 mt-2 font-medium truncate w-full text-center px-2">{bed.patientName}</p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default WardStaff;
