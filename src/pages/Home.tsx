import { Link } from "react-router-dom";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import ParticleBg from "@/components/particleBg";

const Home = () => {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-blue-100 overflow-hidden relative">
      <ParticleBg />

      <Card className="w-full bg-white max-w-xl min-h-[400px] shadow-xl border border-gray-200 z-10">
        <CardHeader className="text-center">
          <CardTitle className="underline text-3xl font-bold text-black">
            Welcome to Snotes
          </CardTitle>
          <CardDescription className="mt-2 text-gray-600">
            A simple and secure way to manage your notes.
          </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col gap-4 mt-4 px-6">
          <Link to="/login">
            <Button variant="default" className="w-full text-white bg-blue-800 hover:bg-blue-900 cursor-pointer">
              Login
            </Button>
          </Link>

          <Link to="/register">
            <Button variant="default" className="w-full text-white bg-blue-800 hover:bg-blue-900 cursor-pointer">
              Sign Up
            </Button>
          </Link>
        </CardContent>

        <CardFooter className="w-full justify-center text-xs text-gray-400 px-6">
          &copy; {new Date().getFullYear()} Snotes. All rights reserved.
        </CardFooter>
      </Card>
    </div>

  );
};

export default Home;

