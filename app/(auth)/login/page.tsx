"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Loader2 } from "lucide-react"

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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { authApi } from "@/lib/api-client"
import { toast } from "sonner"

const loginSchema = z.object({
    usernameOrEmail: z.string().min(1, "Username or Email is required"),
    password: z.string().min(1, "Password is required"),
})

type LoginFormValues = z.infer<typeof loginSchema>

export default function LoginPage() {
    const router = useRouter()
    const [isLoading, setIsLoading] = useState(false)

    const form = useForm<LoginFormValues>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            usernameOrEmail: "",
            password: "",
        },
    })

    async function onSubmit(data: LoginFormValues) {
        setIsLoading(true)
        try {
            // API expects LoginRequest: { usernameOrEmail, password }
            const response = await authApi.authenticateUser({
                loginRequest: {
                    "email": data.usernameOrEmail,
                    password: data.password
                }
            })

            const d = response.data as {
                "id": 5,
                "email": "gagi@gmail.com",
                "roles": [
                    "ROLE_CLIENT"
                ],
                "token": "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJnYWdpQGdtYWlsLmNvbSIsImlhdCI6MTc2NzQ3MjY1MywiZXhwIjoxNzY3NTU5MDUzfQ.Ib-b_4PbHs_ljfVmqwP9SIN6_QHCOk86IiOSE69pyp4",
                "type": "Bearer"
            }

            console.log("Login success:", d)

            // If there's a token in the response data, save it. 
            // This part depends on the actual API response structure.
            // Let's assume there might be a token or we just redirect.
            // Ideally we would have a storage utility or context.

            // @ts-ignore - Assuming data might have accessToken
            if (d.token) {
                // @ts-ignore
                localStorage.setItem("accessToken", d.token)
            }

            toast.success("Logged in successfully")
            router.push("/admin/products") // Redirect to dashboard
        } catch (error: any) {
            console.error("Login error:", error)
            toast.error("Failed to login", {
                description: error.response?.data?.message || "Invalid credentials or server error"
            })
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12 dark:bg-gray-950 sm:px-6 lg:px-8">
            <Card className="w-full max-w-md">
                <CardHeader className="space-y-1">
                    <CardTitle className="text-2xl font-bold tracking-tight">Sign in to your account</CardTitle>
                    <CardDescription>
                        Enter your credentials below to access the admin dashboard
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                            <FormField
                                control={form.control}
                                name="usernameOrEmail"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Username or Email</FormLabel>
                                        <FormControl>
                                            <Input placeholder="admin" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="password"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Password</FormLabel>
                                        <FormControl>
                                            <Input type="password" placeholder="••••••••" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <Button type="submit" className="w-full" disabled={isLoading}>
                                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Sign In
                            </Button>
                        </form>
                    </Form>
                    <div className="mt-4 text-center text-sm">
                        Don&apos;t have an account?{" "}
                        <Link href="/signup" className="underline underline-offset-4 hover:text-primary">
                            Sign up
                        </Link>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
