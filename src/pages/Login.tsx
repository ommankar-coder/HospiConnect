import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'react-hot-toast';
import { Activity, ShieldCheck, User, Stethoscope } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'admin' | 'staff' | 'patient'>('admin');
  const { login, isLoading } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (!email || !password) {
        toast.error('Please enter both email and password');
        return;
      }
      await login(email, role);
      toast.success('Logged in successfully!');
      navigate('/');
    } catch (error) {
      toast.error('Failed to log in');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <div className="flex justify-center items-center gap-2 mb-2">
            <Activity className="h-10 w-10 text-primary" />
            <h1 className="text-4xl font-black bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">HospiConnect</h1>
          </div>
          <p className="text-muted-foreground font-medium">Smart Healthcare Management System</p>
        </div>

        <Card className="border-none shadow-2xl rounded-2xl overflow-hidden">
          <div className="bg-primary h-2" />
          <CardHeader className="space-y-1 pt-8">
            <CardTitle className="text-2xl font-bold text-center">Welcome back</CardTitle>
            <CardDescription className="text-center">
              Please choose your role for access
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 pt-2">
            <div className="grid grid-cols-3 gap-3">
              {[
                { id: 'admin', icon: ShieldCheck, label: 'Admin' },
                { id: 'staff', icon: Stethoscope, label: 'Staff' },
                { id: 'patient', icon: User, label: 'Patient' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setRole(item.id as any)}
                  className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all ${
                    role === item.id 
                      ? 'border-primary bg-primary/5 text-primary' 
                      : 'border-slate-100 bg-slate-50 text-slate-400 hover:border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <item.icon className="h-6 w-6 mb-1" />
                  <span className="text-xs font-bold uppercase tracking-tighter">{item.label}</span>
                </button>
              ))}
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="font-semibold text-slate-700">Email address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  className="h-12 border-slate-200 focus:border-primary rounded-xl"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password" title="password" className="font-semibold text-slate-700">Password</Label>
                  <a href="#" className="text-xs text-primary font-bold hover:underline">Forgot?</a>
                </div>
                <Input
                  id="password"
                  type="password"
                  className="h-12 border-slate-200 focus:border-primary rounded-xl"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <Button type="submit" className="w-full h-12 text-base font-bold rounded-xl shadow-lg mt-2" disabled={isLoading}>
                {isLoading ? 'Processing...' : 'Secure Login'}
              </Button>
            </form>
          </CardContent>
          <CardFooter className="pb-8 flex justify-center border-t border-slate-50 mt-4 pt-6">
             <p className="text-sm text-slate-500">
               New to HospiConnect? <Link to="/signup" className="text-primary font-bold hover:underline">Join Now</Link>
             </p>
          </CardFooter>
        </Card>
        
        <div className="text-center text-xs text-slate-400 font-medium">
          © 2026 HospiConnect Health Services. Secure Environment.
        </div>
      </div>
    </div>
  );
};

export default Login;
