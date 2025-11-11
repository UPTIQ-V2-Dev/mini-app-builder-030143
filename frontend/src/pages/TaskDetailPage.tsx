import { useParams, Navigate } from 'react-router-dom';
import { TaskDetail } from '@/components/TaskDetail';
import { EmptyState } from '@/components/EmptyState';
import { Button } from '@/components/ui/button';
import { useTask } from '@/hooks/useTasks';
import { Link } from 'react-router-dom';

export const TaskDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  
  if (!id) {
    return <Navigate to="/" replace />;
  }
  
  const { data: task, isLoading, error } = useTask(id);

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <EmptyState
          title="Task not found"
          description="The task you're looking for doesn't exist or may have been deleted."
          action={
            <Button asChild>
              <Link to="/">
                Back to Tasks
              </Link>
            </Button>
          }
        />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {task ? (
        <TaskDetail task={task} isLoading={isLoading} />
      ) : (
        <TaskDetail task={{} as any} isLoading={isLoading} />
      )}
    </div>
  );
};