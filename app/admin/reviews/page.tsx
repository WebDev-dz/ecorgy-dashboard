'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Review } from '@/lib/api/models';
import { reviewApi } from '@/lib/api-client';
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
import { Star, Trash2 } from "lucide-react"

export default function ReviewsPage() {
    const queryClient = useQueryClient();
    const { token } = useAuth();

    const { data: reviews = [], isLoading, isError } = useQuery({
        queryKey: ['reviews'],
        queryFn: async () => {
            const res = await reviewApi.getAllReviews({
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            });
            return res.data;
        },
    });

    const deleteMutation = useMutation({
        mutationFn: async (id: number) => {
            await reviewApi.deleteReview({ id }, { headers: token ? { Authorization: `Bearer ${token}` } : {} });
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['reviews'] });
        },
    });

    const handleDelete = async (id: number) => {
        if (!confirm('Are you sure you want to delete this review?')) return;
        deleteMutation.mutate(id);
    };

    return (
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
            <div className="flex items-center justify-between space-y-2">
                <h2 className="text-3xl font-bold tracking-tight">Reviews</h2>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Customer Reviews</CardTitle>
                    <CardDescription>
                        View customer feedback and ratings.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {isLoading ? (
                        <div className="text-center py-4">Loading reviews...</div>
                    ) : isError ? (
                        <div className="text-center py-4 text-red-500">Failed to load reviews</div>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-[80px]">ID</TableHead>
                                    <TableHead>Rating</TableHead>
                                    <TableHead>Comment</TableHead>
                                    <TableHead className="text-right">Created At</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {reviews.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={5} className="text-center h-24">
                                            No reviews found.
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    reviews.map((review) => (
                                        <TableRow key={review.id}>
                                            <TableCell className="font-medium">{review.id}</TableCell>
                                            <TableCell>
                                                <div className="flex items-center gap-1">
                                                    {review.rating} <Star className="h-3 w-3 fill-current text-yellow-500" />
                                                </div>
                                            </TableCell>
                                            <TableCell>{review.comment}</TableCell>
                                            <TableCell className="text-right">
                                                {review.createdAt ? new Date(review.createdAt).toLocaleDateString() : '-'}
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <Button
                                                    variant="destructive"
                                                    size="sm"
                                                    onClick={() => review.id && handleDelete(review.id)}
                                                    disabled={deleteMutation.status === 'pending'}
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
        </div>
    );
}
