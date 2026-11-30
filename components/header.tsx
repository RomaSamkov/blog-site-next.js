import Link from "next/link";
import Image from "next/image";

export default function Header() {
  return (
    <header className="flex h-14 items-center justify-between border-b border-zinc-300 px-4 py-8 sm:px-6 sm:py-10">
      <Link href="/">
        <Image
          src="/next.svg"
          alt="Logo"
          width={100}
          height={100}
          className="h-auto w-25"
          priority
        />
      </Link>
      <nav className="mt-4 flex items-center gap-4 text-sm font-medium text-zinc-600">
        <ul className="flex space-x-4">
          <li>
            <Link href="/" className="text-lg font-medium hover:text-blue-500">
              Home
            </Link>
          </li>
          <li>
            <Link
              href="/about"
              className="text-lg font-medium hover:text-blue-500"
            >
              About
            </Link>
          </li>
          <li>
            <Link
              href="/posts"
              className="text-lg font-medium hover:text-blue-500"
            >
              Posts
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
