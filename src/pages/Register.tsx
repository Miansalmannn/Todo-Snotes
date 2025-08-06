import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../api/auth";
import { toast } from "sonner";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import ParticleBg from "@/components/particleBg";


const Register = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await registerUser({ username, password });


      if (res.status >= 200 && res.status < 300) {
        toast.success(res.data.message || "Registration successful!");
        navigate("/login");
      } else {
        throw new Error(res.data?.error || "Registration failed.");
      }
    } catch (err: any) {
      const message =
        err.response?.data?.error ||
        err.message ||
        "Registration failed. Try again.";
      toast.error(message);
    }
  };

  return (
  <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-blue-100 overflow-hidden relative">
    
    {/* Background particles with lower z-index */}
    <div className="absolute inset-0 z-0">
      <ParticleBg />
    </div>

    {/* Foreground content with higher z-index */}
    <div className="z-10 px-4 w-full flex items-center justify-center">
      <Card className="w-full max-w-sm bg-white shadow-lg rounded-xl">
        <CardHeader className="text-center space-y-1">
          <CardTitle className="underline text-2xl font-bold">Sign Up</CardTitle>
          <CardDescription>Create an account to save your notes.</CardDescription>
        </CardHeader>

        <form onSubmit={handleRegister}>
          <CardContent className="space-y-4">
            <div className="space-y-1">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div className="space-y-1">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </CardContent>

          <CardFooter className="mt-4">
            <Button
              className="w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold cursor-pointer"
              type="submit"
            >
              Sign Up
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  </div>
);

};

export default Register;
