import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-4xl font-bold text-blue-600">Bienvenue sur ETNAir !</h1>
      <p className="mt-4 text-lg text-gray-700">
        Explorez des logements uniques dans le monde entier.
      </p>
      <Link href="/annonces">
        <button className="mt-6 px-6 py-2 bg-blue-500 text-white rounded-lg shadow-md hover:bg-blue-600">
          Explorez maintenant
        </button>
      </Link>
    </main>
  );
}
