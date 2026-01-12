'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Admin, User } from '@/lib/api/models';
import { adminApi, userApi } from '@/lib/api-client';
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Trash2 } from "lucide-react"

export default function UsersPage() {
    const queryClient = useQueryClient();
    const { token } = useAuth();

    const { data: admins = [], isLoading: loadingAdmins } = useQuery({
        queryKey: ['admins'],
        queryFn: async () => {
            const res = await adminApi.getAllAdmins();
            return res.data;
        },
    });

    const { data: users = [], isLoading: loadingUsers } = useQuery({
        queryKey: ['users'],
        queryFn: async () => {
            const res = await userApi.getAllUsers();
            return res.data;
        },
    });

    const deleteAdminMutation = useMutation({
        mutationFn: async (id: number) => {
            await adminApi.deleteAdmin({ id }, { headers: token ? { Authorization: `Bearer ${token}` } : {} });
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admins'] });
        },
    });

    const deleteUserMutation = useMutation({
        mutationFn: async (id: number) => {
            await userApi.deleteUser({ id }, { headers: token ? { Authorization: `Bearer ${token}` } : {} });
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['users'] });
        },
    });

    const handleDeleteAdmin = async (id: number) => {
        if (!confirm('Are you sure you want to delete this admin?')) return;
        deleteAdminMutation.mutate(id);
    };

    const handleDeleteUser = async (id: number) => {
        if (!confirm('Are you sure you want to delete this user?')) return;
        deleteUserMutation.mutate(id);
    };

    return (
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
            <div className="flex items-center justify-between space-y-2">
                <h2 className="text-3xl font-bold tracking-tight">Users & Admins</h2>
            </div>

            <Tabs defaultValue="admins" className="space-y-4">
                <TabsList>
                    <TabsTrigger value="admins">Admins</TabsTrigger>
                    <TabsTrigger value="users">Users</TabsTrigger>
                </TabsList>
                <TabsContent value="admins">
                    <Card>
                        <CardHeader>
                            <CardTitle>Administrators</CardTitle>
                            <CardDescription>
                                Manage system administrators.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            {loadingAdmins ? (
                                <div className="text-center py-4">Loading admins...</div>
                            ) : (
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="w-[80px]">ID</TableHead>
                                            <TableHead>Name</TableHead>
                                            <TableHead>Email</TableHead>
                                            <TableHead>Phone</TableHead>
                                            <TableHead className="text-right">Actions</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {admins.length === 0 ? (
                                            <TableRow>
                                                <TableCell colSpan={5} className="text-center h-24">
                                                    No admins found.
                                                </TableCell>
                                            </TableRow>
                                        ) : (
                                            admins.map((admin) => (
                                                <TableRow key={admin.id}>
                                                    <TableCell className="font-medium">{admin.id}</TableCell>
                                                    <TableCell>{admin.firstName} {admin.lastName}</TableCell>
                                                    <TableCell>{admin.email}</TableCell>
                                                    <TableCell>{admin.phoneNumber}</TableCell>
                                                    <TableCell className="text-right">
                                                        <Button
                                                            variant="destructive"
                                                            size="sm"
                                                            onClick={() => admin.id && handleDeleteAdmin(admin.id)}
                                                            disabled={deleteAdminMutation.status === 'pending'}
                                                        >
                                                            <Trash2 className="h-4 w-4" />
                                                        </Button>
                                                    </TableCell>
                                                </TableRow>
                                            ))
                                        )}
                                    </TableBody>
                                </Table>
                            )}
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="users">
                    <Card>
                        <CardHeader>
                            <CardTitle>Users</CardTitle>
                            <CardDescription>
                                Manage registered users.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            {loadingUsers ? (
                                <div className="text-center py-4">Loading users...</div>
                            ) : (
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="w-[80px]">ID</TableHead>
                                            <TableHead>Name</TableHead>
                                            <TableHead>Email</TableHead>
                                            <TableHead>Phone</TableHead>
                                            <TableHead className="text-right">Actions</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {users.length === 0 ? (
                                            <TableRow>
                                                <TableCell colSpan={5} className="text-center h-24">
                                                    No users found.
                                                </TableCell>
                                            </TableRow>
                                        ) : (
                                            users.map((user) => (
                                                <TableRow key={user.id}>
                                                    <TableCell className="font-medium">{user.id}</TableCell>
                                                    <TableCell>{user.firstName} {user.lastName}</TableCell>
                                                    <TableCell>{user.email}</TableCell>
                                                    <TableCell>{user.phoneNumber}</TableCell>
                                                    <TableCell className="text-right">
                                                        <Button
                                                            variant="destructive"
                                                            size="sm"
                                                            onClick={() => user.id && handleDeleteUser(user.id)}
                                                            disabled={deleteUserMutation.status === 'pending'}
                                                        >
                                                            <Trash2 className="h-4 w-4" />
                                                        </Button>
                                                    </TableCell>
                                                </TableRow>
                                            ))
                                        )}
                                    </TableBody>
                                </Table>
                            )}
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}
