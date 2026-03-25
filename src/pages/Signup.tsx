import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'react-hot-toast';
import { Activity, ShieldCheck, User, Stethoscope, CheckCircle2 } from 'lucide-react';

const Signup = () => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<'admin' | 'staff' | 'patient'>('patient');
  const { register, isLoading } = useAuth();
  const navigate = useNavigate();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (!email || !name) {
        toast.error('Please fill in all fields');
        return;
      }
      await register(email, name, role);
      toast.success('Account created successfully!');
      navigate('/');
    } catch (error) {
      toast.error('Failed to create account');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full py-8">
        <div className="text-center mb-10">
          <div className="flex justify-center items-center gap-2 mb-2">
            <Activity className="h-10 w-10 text-primary" />
            <h1 className="text-4xl font-black bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent underline-offset-8">HospiConnect</h1>
          </div>
          <p className="text-muted-foreground font-medium">Join our healthcare network today</p>
        </div>

        <Card className="border-none shadow-2xl rounded-2xl overflow-hidden relative">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-blue-400" />
          <CardHeader className="space-y-1 pt-10">
            <CardTitle className="text-2xl font-bold text-center">Create Account</CardTitle>
            <CardDescription className="text-center">
              Simple steps to get started
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 pt-2">
            <div className="flex flex-col gap-3">
              <Label className="font-semibold text-slate-700">I am a...</Label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'admin', icon: ShieldCheck, label: 'Admin' },
                  { id: 'staff', icon: Stethoscope, label: 'Staff' },
                  { id: 'patient', icon: User, label: 'Patient' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setRole(item.id as any)}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all relative ${
                      role === item.id 
                        ? 'border-primary bg-primary/5 text-primary' 
                        : 'border-slate-100 bg-slate-50 text-slate-400 hover:border-slate-200'
                    }`}
                  >
                    {role === item.id && <CheckCircle2 className="h-4 w-4 absolute top-1 right-1 text-primary fill-white" />}
                    <item.icon className="h-5 w-5 mb-1" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleSignup} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="font-semibold text-slate-700">Full Name</Label>
                <Input
                  id="name"
                  placeholder="e.g. Dr. John Doe"
                  className="h-12 border-slate-200 focus:border-primary rounded-xl"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="font-semibold text-slate-700">Work Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="name@hospital.com"
                  className="h-12 border-slate-200 focus:border-primary rounded-xl"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <Button type="submit" className="w-full h-12 text-base font-bold rounded-xl shadow-lg mt-4" disabled={isLoading}>
                {isLoading ? 'Creating Account...' : 'Get Instant Access'}
              </Button>
            </form>
          </CardContent>
          <CardFooter className="pb-8 flex justify-center border-t border-slate-50 mt-4 pt-6">
             <p className="text-sm text-slate-500">
               Already have an account? <Link to="/login" className="text-primary font-bold hover:underline">Log In</Link>
             </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};

export default Signup;
