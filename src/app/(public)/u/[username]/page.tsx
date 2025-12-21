import type { Metadata } from "next"

interface Props {}
export const metadata: Metadata = {
    title: 'Profile'
}

export default function page({}: Props) {
    return <div>Profile</div>
}
