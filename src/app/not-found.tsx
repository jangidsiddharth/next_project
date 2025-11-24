"use client";

import Link from "next/link";

export default function Error() {
  return (
    <div className="text-center mt-20">
      <h2 className="text-2xl font-bold">Something went wrong!</h2>
      <p className="text-sm text-gray-500 mt-2">Please go to valid path</p>
      <Link href={"/"} className="text-xl text-blue-500 mt-2">
        Go to Home
      </Link>
    </div>
  );
}
