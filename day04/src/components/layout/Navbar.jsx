import Link from "next/link";

export default function Navbar() {
  const links = [
    { name: "Dashboard", href: "/" },
    { name: "Purchase", href: "/purchase" },
    { name: "Stock", href: "/stock" },
  ];

  return (
    <nav className="flex items-center gap-6 p-6 border-b border-gray-200 bg-white">
      <div className="font-bold text-xl text-gray-800">My App</div>
      <div className="flex gap-4">
        {links.map((link) => (
          <Link
            key={link.name}
            href={link.href}
            className="text-gray-600 hover:text-gray-900 font-medium"
          >
            {link.name}
          </Link>
        ))}
      </div>
    </nav>
  );
}
