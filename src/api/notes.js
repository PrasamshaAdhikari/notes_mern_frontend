import { api } from "@/lib/axios"
import { useMutation, useQuery } from "@tanstack/react-query"
import toast from "react-hot-toast"

export const useCreateNote =()=>{
    return useMutation({
        mutationFn: async (data)=>{
            const res= await api.post("/notes", data)
            return res.data.data
        },
        onError: (err)=>{
            toast.error(err?.response?.data?.message || "An error occurred")
        },
        

    })
}

export const useGetNotes = () =>{
    return useQuery({
        queryFn : async ()=>{
            const res =await api.get("/notes")
            return res.data.data
        },
        queryKey : ["notes"]
    })
}

export const useDeleteNote =()=>{
    return useMutation({
        mutationFn: async (id)=>{
            await api.delete(`/notes/${id}`)
            
        },
        onError: (err)=>{
            toast.error(err?.response?.data?.message || "An error occurred")
        },
        

    })
}

export const useGetNotesById = (id) =>{
    return useQuery({
        queryFn : async ()=>{
            const res =await api.get(`/notes/${id}`)
            return res.data.data
        },
        queryKey : ["note", id],
        enabled: Boolean(id)
    })
}

export const useEditNote = () => {
    return useMutation({
    mutationFn: async (data) => {
        const res = await api.patch(`/notes/${data.id}`, data);
        return res.data.data;
    },
    onError: (err) => {
        toast.error(err?.response?.data?.message || "An error occurred");
    },
    });
};
