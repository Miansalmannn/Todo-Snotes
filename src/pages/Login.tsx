import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../api/auth";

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

const Login: React.FC = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await loginUser({ username, password });
      navigate("/dashboard");
    } catch (err: any) {
      const errorMsg = err.response?.data?.error || "Login failed. Please try again.";
      setError(errorMsg);
    }
  };

  return (
  <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-blue-100 overflow-hidden relative">
    <div className="absolute inset-0 z-0">
      <ParticleBg />
    </div>

    <div className="min-h-screen flex items-center justify-center bg-transparent px-4 z-10">
      <Card className="w-full max-w-sm bg-white shadow-lg rounded-xl">
        <CardHeader className="text-center space-y-1">
          <CardTitle className="underline text-2xl font-bold">Login</CardTitle>
          <CardDescription className="text-gray-500 text-sm">
            Enter your credentials to access your notes.
          </CardDescription>
        </CardHeader>

        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            {error && <p className="text-red-500 text-sm">{error}</p>}

            <div className="space-y-1">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username"
                required
              />
            </div>

            <div className="space-y-1">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
            </div>
          </CardContent>

          <CardFooter className="mt-4">
            <Button
              className="w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold cursor-pointer"
              type="submit"
            >
              Login
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  </div>
);

};

export default Login;
  