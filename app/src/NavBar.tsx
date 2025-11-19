import Link from "next/link";

export default function NavBar() {
    return (
        <div className="bg-gray-200 p-5 border-b-1 flex gap-3">
            <Link className="border rounded p-2 hover:bg-gray-300" href='/'>Home</Link>
        </div>
    )
}