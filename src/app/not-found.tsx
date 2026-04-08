import Link from "next/link";
import { Spotlight } from "@/components/ui/spotlight";
import { Button } from "@/components/ui/moving-border";

export default function NotFound() {
    return (

        <div className="h-screen flex flex-col items-center justify-center">
            <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="aqua" />
            <h1 className="text-5xl font-bold text-red-500">404</h1>
            <p className="text-lg mt-4 text-gray-600">
                Page not found
            </p>

            <div className="mt-4">
                <Link href={"/"}>
                    <Button
                    borderRadius="1.75rem"
                    className="bg-white dark:bg-black text-black dark:text-white border-neutral-200 dark:border-slate-800"
                    >
                    Go Back Home 
                    </Button>
                </Link>
            </div>
        </div>
    );
}