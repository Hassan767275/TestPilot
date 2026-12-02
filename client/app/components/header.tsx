import Image from "next/image";

export default function Header() {
  return (
    <div className="border-b border-neutral-200 w-full">
      <header className="h-16 py-2 px-3 flex items-center w-full max-w-5xl mx-auto">
        <Image
          src="/logo.png"
          width={50}
          height={50}
          className="rounded-lg"
          alt="Website Logo"
        />
        <h1 className="font-bold text-2xl ml-4">TestPilot</h1>
      </header>
    </div>
  );
}
