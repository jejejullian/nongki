import Link from "next/link";
import { auth } from "@/auth";
import UserMenu from "@/components/UserMenu";
import LoginButton from "@/components/LoginButton";

export default async function Navbar() {
  const session = await auth();

  return (
    <nav className="flex items-center justify-between p-4">
      <Link href="/" className="font-logo">
        Nongki
      </Link>

      {session?.user ? <UserMenu user={session.user} /> : <LoginButton />}
    </nav>
  );
}