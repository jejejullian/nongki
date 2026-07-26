import Link from "next/link";
import { Button } from "@/components/ui/button"; 

export default function ForbiddenPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4 md:p-0 gap-6">
      <div className="text-center">
        <h1 className="text-8xl md:text-9xl font-bold">403</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Akses Ditolak. Halaman ini khusus untuk Admin.
        </p>
      </div>
      <Button asChild>
        <Link href="/">Kembali ke Beranda</Link>
      </Button>
    </div>
  );
}   