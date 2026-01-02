import { Button } from "@/components/ui/button"
import { Link, useNavigate } from "react-router"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useRegister } from "@/api/auth"
import { useState } from "react"

export default function Register() {
  const register=useRegister()
  const navigate= useNavigate()
  const [formValues, setFormValues] = useState({
      email: "",
      password: "",
      username: "",
  })
  const handleSubmit=async (e)=>{
          e.preventDefault()
          try {
            await register.mutateAsync(formValues)
            navigate("/login")

          }catch(error){
            console.error("Registration failed:", error)
          }
        }
  return (
    <div className="flex items-center justify-center h-dvh">
    <Card className="w-full max-w-sm mx-auto">
      <CardHeader>
        <CardTitle>Register your account</CardTitle>
        <CardDescription>
          Enter your email below to create your account
        </CardDescription>
        <CardAction>
          <Button variant="link" asChild>
            <Link to="/login">Log In</Link>
          </Button>
        </CardAction>
      </CardHeader>
      
        <form onSubmit={handleSubmit}>
          <CardContent>
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <Label htmlFor="username">Name</Label>
              <Input
                id="name"
                type="text"
                placeholder="Your Name"
                value={formValues.username}
                onChange={(e) =>
                    setFormValues((prev) => ({
                    ...prev,
                    username: e.target.value,
                    }))
                }
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="prasamsha@example.com"
                value={formValues.email}
                onChange={(e) =>
                    setFormValues((prev) => ({
                    ...prev,
                    email: e.target.value,
                    }))
                }
                required
              />
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password">Password</Label>
                <a
                  href="#"
                  className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                >
                  Forgot your password?
                </a>
              </div>
              <Input id="password" 
              type="password"
              value={formValues.password}
                onChange={(e) =>
                    setFormValues((prev) => ({
                    ...prev,
                    password: e.target.value,
                    }))
                }
              required />
            </div>
          </div>
        
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <Button type="submit" className="w-full">
          Register
        </Button>
        <Button type='submit' variant="outline" className="w-full">
          Login with Google
        </Button>
      </CardFooter>
        </form>
    </Card>
  </div>
  )
}
