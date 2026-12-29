
import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center text-center">


      <Image
        src="/images/404-bear.png"
        alt="Cute teddy bear 404 page not found"
        width={1200}
        height={900}
        priority
        className="block h-auto w-full max-w-xl object-contain"
      />
      <Link
        href="/"
        className="mt-[-60px] rounded-xl bg-teal-600 px-7 py-3 font-semibold text-white shadow-sm transition hover:bg-teal-700"
      >
        ← Go to Dashboard
      </Link>
      {/* Footer Text */}
      <div className="mt-4 text-sm">
        <span className="font-semibold text-teal-600">
          PeopleDesk
        </span>
        <span className="text-slate-500">
          {" "}| Employee Management
        </span>
      </div>
    </div>
  );
}
