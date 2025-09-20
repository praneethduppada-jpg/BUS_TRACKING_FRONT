import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Bus, User, Shield, Building2, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { loginSuccess, UserRole } from '@/store/slices/authSlice';
import { toast } from 'sonner';

const Login: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleLogin = async (role: UserRole, email: string, password: string) => {
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const mockUser = {
        id: '1',
        name: role === 'passenger' ? 'John Doe' : 
              role === 'conductor_driver' ? 'Driver Smith' :
              role === 'admin' ? 'Admin Kumar' : 'Municipal Officer',
        email,
        role,
        phoneNumber: '+91 9876543210'
      };

      dispatch(loginSuccess(mockUser));
      toast.success(`Welcome back, ${mockUser.name}!`);
      
      // Check if coming from payment flow
      const urlParams = new URLSearchParams(window.location.search);
      const redirectTo = urlParams.get('redirect');
      
      if (redirectTo === 'payment') {
        navigate('/payment');
      } else {
        // Navigate based on role
        switch (role) {
          case 'passenger':
            navigate('/');
            break;
          case 'conductor_driver':
            navigate('/staff');
            break;
          case 'admin':
            navigate('/admin');
            break;
          case 'municipal':
            navigate('/municipal');
            break;
        }
      }
      
      setLoading(false);
    }, 1000);
  };

  const LoginForm: React.FC<{ role: UserRole; title: string; icon: React.ReactNode }> = ({ 
    role, 
    title, 
    icon 
  }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const onSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      handleLogin(role, email, password);
    };

    return (
      <form onSubmit={onSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor={`${role}-email`}>Email</Label>
          <Input
            id={`${role}-email`}
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="h-12"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`${role}-password`}>Password</Label>
          <Input
            id={`${role}-password`}
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="h-12"
          />
        </div>
        <Button
          type="submit"
          className="w-full h-12 btn-hero"
          disabled={loading}
        >
          {loading ? (
            <div className="loading-dots">
              <div></div>
              <div></div>
              <div></div>
            </div>
          ) : (
            <>
              {icon}
              <span className="ml-2">Login as {title}</span>
            </>
          )}
        </Button>
      </form>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/20 flex items-center justify-center p-4">
      <div className="w-full max-w-md animate-scale-in">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Bus className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-gradient">BusTracker Pro</span>
          </div>
          <h1 className="text-3xl font-bold mb-2">Welcome Back</h1>
          <p className="text-muted-foreground">Choose your login type to continue</p>
        </div>

        <Card className="card-bus">
          <CardHeader className="text-center pb-4">
            <CardTitle className="text-xl">Login Portal</CardTitle>
            <CardDescription>
              Access your dashboard with secure login
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="passenger" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="passenger" className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  User
                </TabsTrigger>
                <TabsTrigger value="staff" className="flex items-center gap-2">
                  <Shield className="h-4 w-4" />
                  Staff
                </TabsTrigger>
              </TabsList>

              <TabsContent value="passenger">
                <LoginForm
                  role="passenger"
                  title="Passenger"
                  icon={<User className="h-5 w-5" />}
                />
              </TabsContent>

              <TabsContent value="staff">
                <Tabs defaultValue="conductor_driver" className="w-full">
                  <TabsList className="grid w-full grid-cols-3 mb-4">
                    <TabsTrigger value="conductor_driver" className="text-xs">
                      Driver
                    </TabsTrigger>
                    <TabsTrigger value="admin" className="text-xs">
                      Admin
                    </TabsTrigger>
                    <TabsTrigger value="municipal" className="text-xs">
                      Municipal
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="conductor_driver">
                    <LoginForm
                      role="conductor_driver"
                      title="Driver/Conductor"
                      icon={<Users className="h-5 w-5" />}
                    />
                  </TabsContent>

                  <TabsContent value="admin">
                    <LoginForm
                      role="admin"
                      title="Admin"
                      icon={<Shield className="h-5 w-5" />}
                    />
                  </TabsContent>

                  <TabsContent value="municipal">
                    <LoginForm
                      role="municipal"
                      title="Municipal Officer"
                      icon={<Building2 className="h-5 w-5" />}
                    />
                  </TabsContent>
                </Tabs>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        <div className="text-center mt-6 text-sm text-muted-foreground">
          <p>Demo credentials work with any email/password combination</p>
        </div>
      </div>
    </div>
  );
};

export default Login;