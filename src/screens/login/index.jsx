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
import { useState } from "react"
import { useLogin } from "@/api/auth"

export default function Login() {
    const login= useLogin()
    const navigate= useNavigate()
const [formValues, setFormValues] = useState({
    email: "",
    password: "",
})

const handleSubmit = async (e) => {
    e.preventDefault()

    try {
    await login.mutateAsync(formValues)

    setFormValues({
        email: "",
        password: "",
    })

    navigate("/")
    } catch (error) {
    console.error("Login failed:", error)
    }
}


return (
    
    <div className="flex items-center justify-center h-dvh">
    <Card className="w-full max-w-sm mx-auto">
        <CardHeader>
        <CardTitle>Log in to your account</CardTitle>
        <CardDescription>
            Enter your email below to log in to your account
        </CardDescription>
        <CardAction>
            <Button variant="link" asChild>
            <Link to="/register">Register</Link>
            </Button>
        </CardAction>
        </CardHeader>

        <CardContent>
        <form onSubmit={handleSubmit}>
            <div className="flex flex-col gap-6">
            <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                id="email"
                type="email"
                placeholder="p@example.com"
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
                <Label htmlFor="password">Password</Label>
                <Input
                id="password"
                type="password"
                value={formValues.password}
                onChange={(e) =>
                    setFormValues((prev) => ({
                    ...prev,
                    password: e.target.value,
                    }))
                }
                required
                />
            </div>

            <Button type="submit" className="w-full">
                Login
            </Button>
            </div>
        </form>
        </CardContent>
    </Card>
    </div>
)
}
