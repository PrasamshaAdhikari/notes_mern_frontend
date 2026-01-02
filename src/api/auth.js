import { api } from "@/lib/axios"
import { useMutation, useQuery } from "@tanstack/react-query"
import toast from "react-hot-toast"

export const useLogin=()=>{
    return useMutation({
        mutationFn: async (data)=>{
            const res= await api.post("/auth/login", data)
            localStorage.setItem("token", res.data.data.token)
            return res
        },
        onError: (err)=>{
            toast.error(err?.response?.data?.message || "An error occurred")
        },
        onSuccess: (res)=>
            toast.success(res?.data?.data?.message || "Login success")

    })
}

export const useRegister=()=>{
    return useMutation({
        mutationFn: async (data)=>{
            const res= await api.post("/auth/register", data)
            return res
        },
        onError: (err)=>{
            toast.error(err?.response?.data?.message || "An error occurred")
        },
        onSuccess: (res)=>
            toast.success(res?.data?.data?.message || "Registration success")

    })
}
export const useGetMe=()=>{
    return useQuery({
        queryFn: async()=>{
            const res= await api.get("/auth/me")
            return res.data.data
        },
        queryKey: ["prasam"]
    })
}