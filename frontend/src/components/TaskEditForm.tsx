import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { useUpdateTask } from '@/hooks/useTasks';
import { LoadingSpinner } from './LoadingSpinner';
import type { Task, UpdateTaskInput } from '@/types/task';

const updateTaskSchema = z.object({
  title: z.string().min(1, 'Title is required').max(100, 'Title must be less than 100 characters'),
  description: z.string().max(500, 'Description must be less than 500 characters').optional(),
  completed: z.boolean(),
});

interface TaskEditFormProps {
  task: Task;
  onSuccess?: () => void;
  onCancel?: () => void;
}

export const TaskEditForm = ({ task, onSuccess, onCancel }: TaskEditFormProps) => {
  const updateTask = useUpdateTask();

  const form = useForm<UpdateTaskInput & { completed: boolean }>({
    resolver: zodResolver(updateTaskSchema),
    defaultValues: {
      title: task.title,
      description: task.description || '',
      completed: task.completed,
    },
  });

  const onSubmit = async (data: UpdateTaskInput & { completed: boolean }) => {
    try {
      await updateTask.mutateAsync({
        id: task.id,
        input: data,
      });
      onSuccess?.();
    } catch (error) {
      console.error('Failed to update task:', error);
    }
  };

  const hasChanges = form.formState.isDirty;

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Title</FormLabel>
              <FormControl>
                <Input
                  placeholder="Enter task title..."
                  {...field}
                  disabled={updateTask.isPending}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Enter task description..."
                  rows={4}
                  {...field}
                  disabled={updateTask.isPending}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="completed"
          render={({ field }) => (
            <FormItem className="flex items-center justify-between rounded-lg border p-4">
              <div className="space-y-0.5">
                <FormLabel className="text-base">Mark as completed</FormLabel>
                <div className="text-sm text-muted-foreground">
                  Toggle the completion status of this task
                </div>
              </div>
              <FormControl>
                <Switch
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  disabled={updateTask.isPending}
                />
              </FormControl>
            </FormItem>
          )}
        />

        <div className="flex justify-end gap-2 pt-4">
          {onCancel && (
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              disabled={updateTask.isPending}
            >
              Cancel
            </Button>
          )}
          <Button 
            type="submit" 
            disabled={updateTask.isPending || !hasChanges}
            className="gap-2"
          >
            {updateTask.isPending && <LoadingSpinner size="sm" />}
            Save Changes
          </Button>
        </div>
      </form>
    </Form>
  );
};