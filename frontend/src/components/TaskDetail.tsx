import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, Edit, Trash2, Calendar, Clock } from 'lucide-react';
import { TaskEditForm } from './TaskEditForm';
import { ConfirmDialog } from './ConfirmDialog';
import { LoadingSpinner } from './LoadingSpinner';
import { useDeleteTask } from '@/hooks/useTasks';
import type { Task } from '@/types/task';
import { formatDistanceToNow, format } from 'date-fns';
import { cn } from '@/lib/utils';

interface TaskDetailProps {
  task: Task;
  isLoading?: boolean;
}

export const TaskDetail = ({ task, isLoading }: TaskDetailProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const deleteTask = useDeleteTask();
  const navigate = useNavigate();

  const handleDelete = async () => {
    try {
      await deleteTask.mutateAsync(task.id);
      navigate('/', { replace: true });
    } catch (error) {
      console.error('Failed to delete task:', error);
    }
  };

  const handleEditSuccess = () => {
    setIsEditing(false);
  };

  if (isLoading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-8">
          <div className="flex items-center gap-2">
            <LoadingSpinner />
            <span className="text-muted-foreground">Loading task...</span>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <Card>
        <CardHeader className="pb-4">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" asChild>
                  <Link to="/" className="gap-2">
                    <ArrowLeft className="h-4 w-4" />
                    Back to Tasks
                  </Link>
                </Button>
              </div>
              <div className="flex items-center gap-3">
                <h1 className={cn(
                  "text-2xl font-bold tracking-tight",
                  task.completed && "line-through text-muted-foreground"
                )}>
                  {task.title}
                </h1>
                <Badge variant={task.completed ? 'secondary' : 'default'}>
                  {task.completed ? 'Completed' : 'Pending'}
                </Badge>
              </div>
            </div>
            
            {!isEditing && (
              <div className="flex items-center gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => setIsEditing(true)}
                  className="gap-2"
                >
                  <Edit className="h-4 w-4" />
                  Edit
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowDeleteDialog(true)}
                  className="gap-2 text-destructive hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                  Delete
                </Button>
              </div>
            )}
          </div>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {isEditing ? (
            <TaskEditForm 
              task={task} 
              onSuccess={handleEditSuccess}
              onCancel={() => setIsEditing(false)}
            />
          ) : (
            <div className="space-y-6">
              {task.description && (
                <div>
                  <h3 className="font-medium mb-2">Description</h3>
                  <p className={cn(
                    "text-muted-foreground whitespace-pre-wrap",
                    task.completed && "line-through"
                  )}>
                    {task.description}
                  </p>
                </div>
              )}
              
              <Separator />
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h4 className="font-medium text-sm">Created</h4>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>{format(new Date(task.createdAt), 'PPP')}</span>
                  </div>
                  <div className="text-xs text-muted-foreground ml-6">
                    {formatDistanceToNow(new Date(task.createdAt), { addSuffix: true })}
                  </div>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-medium text-sm">Last Updated</h4>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{format(new Date(task.updatedAt), 'PPP')}</span>
                  </div>
                  <div className="text-xs text-muted-foreground ml-6">
                    {formatDistanceToNow(new Date(task.updatedAt), { addSuffix: true })}
                  </div>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <ConfirmDialog
        open={showDeleteDialog}
        onOpenChange={setShowDeleteDialog}
        title="Delete Task"
        description={`Are you sure you want to delete "${task.title}"? This action cannot be undone.`}
        onConfirm={handleDelete}
        confirmText="Delete"
        variant="destructive"
      />
    </>
  );
};