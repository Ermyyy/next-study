import Link from "next/link";
import type { ImenuItem } from "./menu.data";

interface Props {menuItem: ImenuItem, isActive: boolean}

export function MenuItem({menuItem, isActive}: Props) {
    return <Link href={menuItem.href} className={isActive ? 'text-white' : 'text-white/80'}>
        {menuItem.name}</Link>
}
