'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Task } from '@/lib/api/models';
import { taskApi } from '@/lib/api-client';
import { useAuth } from '@/components/auth-provider';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Trash2, Pencil } from "lucide-react"
import { TaskSheet } from './task-sheet';

export default function TasksPage() {
    const queryClient = useQueryClient();
    const { token } = useAuth();
    const [sheetOpen, setSheetOpen] = useState(false);
    const [selectedTask, setSelectedTask] = useState<Task | null>(null);

    const { data: tasks = [], isLoading, isError } = useQuery({
        queryKey: ['tasks'],
        queryFn: async () => {
            const res = await taskApi.getAllTasks({
                headers: token ? { Authorization: `Bearer ${token}` } : {},
            });
            return res.data;
        },
    });

    const deleteMutation = useMutation({
        mutationFn: async (id: number) => {
            await taskApi.deleteTask({ id }, { headers: token ? { Authorization: `Bearer ${token}` } : {} });
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['tasks'] });
        },
    });

    const handleDelete = async (id: number) => {
        if (!confirm('Are you sure you want to delete this task?')) return;
        deleteMutation.mutate(id);
    };

    const handleCreate = () => {
        setSelectedTask(null);
        setSheetOpen(true);
    };

    const handleEdit = (task: Task) => {
        setSelectedTask(task);
        setSheetOpen(true);
    };

    return (
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
            <div className="flex items-center justify-between space-y-2">
                <h2 className="text-3xl font-bold tracking-tight">Tasks</h2>
                <Button onClick={handleCreate}>Create Task</Button>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Tasks</CardTitle>
                    <CardDescription>
                        Monitor and manage tasks.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {isLoading ? (
                        <div className="text-center py-4">Loading tasks...</div>
                    ) : isError ? (
                        <div className="text-center py-4 text-red-500">Failed to load tasks</div>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-[80px]">ID</TableHead>
                                    <TableHead>Description</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Created At</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {tasks.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={5} className="text-center h-24">
                                            No tasks found.
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    tasks.map((task) => (
                                        <TableRow key={task.id}>
                                            <TableCell className="font-medium">{task.id}</TableCell>
                                            <TableCell>{task.description}</TableCell>
                                            <TableCell>
                                                <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-primary text-primary-foreground hover:bg-primary/80">
                                                    {task.status}
                                                </span>
                                            </TableCell>
                                            <TableCell>
                                                {task.createdAt ? new Date(task.createdAt).toLocaleDateString() : '-'}
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <div className="flex justify-end gap-2">
                                                    {/* <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        onClick={() => handleEdit(task)}
                                                    >
                                                        <Pencil className="h-4 w-4" />
                                                    </Button> */}
                                                    <Button
                                                        variant="destructive"
                                                        size="sm"
                                                        onClick={() => task.id && handleDelete(task.id)}
                                                        disabled={deleteMutation.status === 'pending'}
                                                    >
                                                        <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    )}
                </CardContent>
            </Card>
            <TaskSheet open={sheetOpen} onOpenChange={setSheetOpen} task={selectedTask} />
        </div>
    );
}
