"use client";
import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { HoveredLink, Menu, MenuItem, ProductItem } from "@/components/ui/navbar-menu";
import Link from "next/link";

export default function Navbar({ className }: { className?: string }) {
    const [active, setActive] = useState<string | null>(null);
    return (
        <div className={cn("fixed top-10 inset-x-0 max-w-2xl mx-auto z-50", className)}>
            <Menu setActive={setActive}>
                <Link href={"/"}>
                    <MenuItem active={active} setActive={setActive} item="Home" />
                </Link>
                <MenuItem active={active} setActive={setActive} item="Our Courses">
                    <div className="flex flex-col space-y-4 text-sm">
                        <HoveredLink href="/courses">All Courses</HoveredLink>
                        <HoveredLink href="/upcoming">Basic Music Theory</HoveredLink>
                        <HoveredLink href="/upcoming">Advanced Composition</HoveredLink>
                        <HoveredLink href="/upcoming">Song Writing</HoveredLink>
                        <HoveredLink href="/upcoming">Music Production</HoveredLink>
                    </div>
                </MenuItem>
                <Link href={"/contact"}>
                    <MenuItem active={active} setActive={setActive} item="Contact Us" />
                </Link>
            </Menu>
        </div>
    )
}