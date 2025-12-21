"use client"

import { PAGES } from "@/config/pages.config";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MENU } from "./menu.data";
import { MenuItem } from "./MenuItem";
import { match } from "path-to-regexp";

export function Menu() {
    const pathname = usePathname()
    return (
        <nav className="flex gap-6 text-white/80">
            {MENU.map(menuItem => (<MenuItem key={menuItem.name} menuItem={menuItem}
            isActive={!!match(menuItem.href)(pathname)}
            />))}
            {/* <Link className={pathname === PAGES.HOME ? 'text-white' : ''} href={PAGES.HOME}>Home</Link>
            <Link className={pathname === PAGES.EXPLORE ? 'text-white' : ''} href={PAGES.EXPLORE}>Explore</Link>
            <Link className={pathname === PAGES.PROFILE_FAKE ? 'text-white' : ''} href={PAGES.PROFILE_FAKE}>Profile</Link> */}
        </nav>
    )
}
