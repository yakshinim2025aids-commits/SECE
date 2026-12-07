import { useState } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import API from "@/services/api"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

function LoginPage() {
  const [formData, setFormData] = useState({ email: "", password: "" })
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value })
  }

  const handleLogin = async (event) => {
    event.preventDefault()
    setLoading(true)
    setMessage("")

    try {
      const response = await API.post("/auth/login", formData, {
        withCredentials: true,
      })
      setMessage(response.data.msg || "Login successful")
      navigate(location.state?.from || "/task", { replace: true })
    } catch (error) {
      setMessage(error.response?.data?.msg || "Login failed. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="flex min-h-[75vh] w-full items-center justify-center bg-slate-50 p-6">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader>
          <CardTitle className="text-center text-2xl">Welcome back</CardTitle>
          <p className="text-center text-sm text-muted-foreground">
            Sign in to continue to your tasks.
          </p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <label className="block space-y-2 text-sm font-medium" htmlFor="login-email">
              Email
              <Input
                id="login-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </label>

            <label className="block space-y-2 text-sm font-medium" htmlFor="login-password">
              Password
              <Input
                id="login-password"
                name="password"
                type="password"
                autoComplete="current-password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </label>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Signing in..." : "Sign in"}
            </Button>
          </form>

          {message && (
            <p className="mt-4 text-center text-sm" role="status">
              {message}
            </p>
          )}

          <p className="mt-4 text-center text-sm">
            Don&apos;t have an account?{" "}
            <Link to="/register" className="font-semibold text-blue-600 hover:underline">
              Register
            </Link>
          </p>
        </CardContent>
      </Card>
    </main>
  )
}

export default LoginPage
