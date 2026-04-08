"use client";

import Link from "next/link";
import { Spotlight } from "@/components/ui/spotlight";
import { Button } from "@/components/ui/moving-border";

export default function Upcoming() {

    return (
        <div className="min-h-screen flex flex-col items-center justify-center px-4">
            <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="aqua" />
            {/* Title */}
            <h1 className="text-5xl md:text-6xl font-extrabold mb-4">
                Coming Soon
            </h1>

            {/* Subtitle */}
            <p className="text-lg text-gray-300 mb-8 text-center max-w-xl">
                We are working hard to bring something amazing. Stay tuned!
            </p>


            {/* Button */}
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