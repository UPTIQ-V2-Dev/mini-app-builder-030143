import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Search, Filter } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TaskItem } from './TaskItem';
import { EmptyState } from './EmptyState';
import { LoadingSpinner } from './LoadingSpinner';
import { AddTaskForm } from './AddTaskForm';
import { useTasks } from '@/hooks/useTasks';
import { filterTasks, sortTasks, getTaskStats } from '@/utils/taskUtils';
import { TaskStatus } from '@/types/task';
import type { Task, TaskFilters } from '@/types/task';

interface TaskListProps {
  onEditTask?: (task: Task) => void;
}

export const TaskList = ({ onEditTask }: TaskListProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<TaskStatus>(TaskStatus.ALL);
  const { data: tasks = [], isLoading, error } = useTasks();

  const filters: TaskFilters = useMemo(() => ({
    status: activeTab,
    search: searchTerm,
  }), [activeTab, searchTerm]);

  const filteredAndSortedTasks = useMemo(() => {
    const filtered = filterTasks(tasks, filters);
    return sortTasks(filtered);
  }, [tasks, filters]);

  const stats = useMemo(() => getTaskStats(tasks), [tasks]);

  if (isLoading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-8">
          <div className="flex items-center gap-2">
            <LoadingSpinner />
            <span className="text-muted-foreground">Loading tasks...</span>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card>
        <CardContent className="py-8">
          <EmptyState
            title="Failed to load tasks"
            description="There was an error loading your tasks. Please try again."
            action={
              <Button onClick={() => window.location.reload()}>
                Retry
              </Button>
            }
          />
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header with stats and add button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Tasks</h1>
          <div className="flex items-center gap-2 mt-1">
            <Badge variant="outline">{stats.total} total</Badge>
            <Badge variant="secondary">{stats.pending} pending</Badge>
            <Badge variant="default">{stats.completed} completed</Badge>
          </div>
        </div>
        <AddTaskForm />
      </div>

      {/* Search and filters */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Manage Tasks</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search tasks..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8"
              />
            </div>
          </div>

          <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as TaskStatus)}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value={TaskStatus.ALL} className="gap-2">
                All <Badge variant="secondary" className="h-5 px-1 text-xs">{stats.total}</Badge>
              </TabsTrigger>
              <TabsTrigger value={TaskStatus.PENDING} className="gap-2">
                Pending <Badge variant="secondary" className="h-5 px-1 text-xs">{stats.pending}</Badge>
              </TabsTrigger>
              <TabsTrigger value={TaskStatus.COMPLETED} className="gap-2">
                Done <Badge variant="secondary" className="h-5 px-1 text-xs">{stats.completed}</Badge>
              </TabsTrigger>
            </TabsList>

            <TabsContent value={activeTab} className="mt-4">
              {filteredAndSortedTasks.length === 0 ? (
                <div className="py-8">
                  {tasks.length === 0 ? (
                    <EmptyState
                      title="No tasks yet"
                      description="Get started by creating your first task to stay organized and productive."
                      action={<AddTaskForm trigger={
                        <Button>Create Your First Task</Button>
                      } />}
                    />
                  ) : searchTerm ? (
                    <EmptyState
                      title="No tasks found"
                      description={`No tasks match "${searchTerm}". Try a different search term.`}
                    />
                  ) : (
                    <EmptyState
                      title={`No ${activeTab} tasks`}
                      description={
                        activeTab === TaskStatus.PENDING
                          ? "Great job! You have no pending tasks."
                          : "No completed tasks yet. Keep working on your pending tasks!"
                      }
                    />
                  )}
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredAndSortedTasks.map((task) => (
                    <TaskItem key={task.id} task={task} onEdit={onEditTask} />
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};