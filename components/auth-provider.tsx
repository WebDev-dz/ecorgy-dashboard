"use client"

import React, { createContext, useContext, useEffect, useMemo, useState } from "react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import axios from "axios"
import { AuthControllerApi, Configuration, type LoginRequest, type SignupRequest } from "@/lib/api"

type AuthContextValue = {
  token: string | null
  user: unknown | null
  isAuthenticated: boolean
  login: (payload: LoginRequest) => Promise<unknown>
  signup: (payload: SignupRequest) => Promise<unknown>
  logout: () => void
  loginStatus: "idle" | "pending" | "success" | "error"
  signupStatus: "idle" | "pending" | "success" | "error"
  loginError?: unknown
  signupError?: unknown
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

function extractToken(data: unknown): string | null {
  const record = data as Record<string, unknown> | null
  const candidates = ["token", "accessToken", "jwt", "idToken"]
  for (const key of candidates) {
    const value = record?.[key]
    if (typeof value === "string" && value.length > 0) return value
  }
  return null
}

export default function AuthProvider({ children }: { children: React.ReactNode }) {
  const queryClient = useQueryClient()
  const [token, setToken] = useState<string | null>(() =>
    typeof window !== "undefined" ? window.localStorage.getItem("accessToken") : null
  )
  const [user, setUser] = useState<unknown | null>(null)

  useEffect(() => {
    if (token) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`
      if (typeof window !== "undefined") {
        window.localStorage.setItem("accessToken", token)
      }
    } else {
      delete axios.defaults.headers.common["Authorization"]
      if (typeof window !== "undefined") {
        window.localStorage.removeItem("accessToken")
      }
    }
  }, [token])

  const authApi = useMemo(() => {
    return new AuthControllerApi(
      new Configuration({
        basePath: process.env.NEXT_PUBLIC_API_BASE_URL,
        baseOptions: {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        },
      })
    )
  }, [token])

  const loginMutation = useMutation({
    mutationKey: ["auth", "login"],
    mutationFn: async (payload: LoginRequest) => {
      const res = await authApi.authenticateUser({ loginRequest: payload })
      const data = res.data as unknown
      const tk = extractToken(data)
      if (tk) setToken(tk)
      setUser(data)
      return data
    },
  })

  const signupMutation = useMutation({
    mutationKey: ["auth", "signup"],
    mutationFn: async (payload: SignupRequest) => {
      const res = await authApi.registerUser({ signupRequest: payload })
      const data = res.data as unknown
      const tk = extractToken(data)
      if (tk) setToken(tk)
      setUser(data)
      return data
    },
  })

  const logout = () => {
    setToken(null)
    setUser(null)
    queryClient.clear()
  }

  const value: AuthContextValue = {
    token,
    user,
    isAuthenticated: !!token,
    login: (payload) => loginMutation.mutateAsync(payload),
    signup: (payload) => signupMutation.mutateAsync(payload),
    logout,
    loginStatus: loginMutation.status,
    signupStatus: signupMutation.status,
    loginError: loginMutation.error,
    signupError: signupMutation.error,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return ctx
}
