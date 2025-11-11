import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { TaskList } from '@/components/TaskList';
import { authService } from '@/services/auth';
import { getStoredUser } from '@/lib/api';
import { LogOut } from 'lucide-react';

export const HomePage = () => {
  const navigate = useNavigate();
  const user = getStoredUser();

  const logoutMutation = useMutation({
    mutationFn: () => authService.logout(),
    onSuccess: () => {
      toast.success('Logged out successfully');
      navigate('/login', { replace: true });
    },
    onError: (error: any) => {
      const message = error?.response?.data?.message || 'Logout failed';
      toast.error(message);
      // Force redirect to login even on error
      navigate('/login', { replace: true });
    },
  });

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Task Manager</h1>
          {user && (
            <p className="text-sm text-muted-foreground">
              Welcome back, {user.name || user.email}
            </p>
          )}
        </div>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={handleLogout}
          disabled={logoutMutation.isPending}
        >
          <LogOut className="w-4 h-4 mr-2" />
          {logoutMutation.isPending ? 'Logging out...' : 'Logout'}
        </Button>
      </div>
      <TaskList />
    </div>
  );
};