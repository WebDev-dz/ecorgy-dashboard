"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { taskApi } from "@/lib/api-client"
import { Task } from "@/lib/api/models"
import { useAuth } from "@/components/auth-provider"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet"
import { useEffect } from "react"
import { toast } from "sonner"

const formSchema = z.object({
  description: z.string().min(1, "Description is required"),
  status: z.string().min(1, "Status is required"),
})

interface TaskSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  task: Task | null
}

export function TaskSheet({ open, onOpenChange, task }: TaskSheetProps) {
  const { token } = useAuth()
  const queryClient = useQueryClient()

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      description: "",
      status: "PENDING",
    },
  })

  useEffect(() => {
    if (task) {
      form.reset({
        description: task.description || "",
        status: task.status || "PENDING",
      })
    } else {
      form.reset({
        description: "",
        status: "PENDING",
      })
    }
  }, [task, form, open])

  const createMutation = useMutation({
    mutationFn: async (values: z.infer<typeof formSchema>) => {
      await taskApi.createTask({ task: values }, { headers: token ? { Authorization: `Bearer ${token}` } : {} })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] })
      toast.success("Task created successfully")
      onOpenChange(false)
      form.reset()
    },
    onError: (error) => {
      toast.error("Failed to create task")
      console.error(error)
    }
  })

  const updateMutation = useMutation({
    mutationFn: async (values: z.infer<typeof formSchema>) => {
        if (!task?.id) throw new Error("Task ID is missing");
        await taskApi.updateTask({ id: task.id, task: { ...task, ...values } }, { headers: token ? { Authorization: `Bearer ${token}` } : {} })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] })
      toast.success("Task updated successfully")
      onOpenChange(false)
      form.reset()
    },
    onError: (error) => {
      toast.error("Failed to update task")
      console.error(error)
    }
  })

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    if (task) {
      updateMutation.mutate(values)
    } else {
      createMutation.mutate(values)
    }
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>{task ? "Edit Task" : "Create Task"}</SheetTitle>
          <SheetDescription>
            {task ? "Update the task details." : "Add a new task to the system."}
          </SheetDescription>
        </SheetHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 mt-4">
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Input placeholder="Task description" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="status"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Status</FormLabel>
                  <FormControl>
                    <select
                        className="flex h-9 w-full items-center justify-between rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                        {...field}
                    >
                        <option value="PENDING">Pending</option>
                        <option value="IN_PROGRESS">In Progress</option>
                        <option value="COMPLETED">Completed</option>
                        <option value="CANCELLED">Cancelled</option>
                    </select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <SheetFooter>
                <Button type="submit" disabled={createMutation.isPending || updateMutation.isPending}>
                    {createMutation.isPending || updateMutation.isPending ? "Saving..." : "Save"}
                </Button>
            </SheetFooter>
          </form>
        </Form>
      </SheetContent>
    </Sheet>
  )
}
