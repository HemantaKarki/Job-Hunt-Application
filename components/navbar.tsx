import { Briefcase } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";
export default function Navbar() {
    return (
        <nav className="border-b border-gray-200 bg-white flex ">
            <div className="container mx-auto flex h-16 items-center px-4 justify-between">
                <Link href="/" className="flex items-center text-xl font-semibold text-primary gap-2">
                    <Briefcase />
                    Job Tracker
                </Link>
            </div>
            <div className="flex items-center gap-4 mr-3">
                <Link href="/sign-in" className="text-gray-500 hover:text-blue-700">
                    Log in
                </Link>
                <Link href="/sign-up" className="ml-4 bg-primary hover:bg-primary/90">
                    <Button>
                        Start for free
                    </Button>
                </Link>
            </div>
        </nav>
    );
}