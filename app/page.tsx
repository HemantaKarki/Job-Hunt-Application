import Image from "next/image";

export default function Home() {
  return (
  <div className="flex min-h-screen flex-col bg-white">
    <main className="flex">
      <section className="container mx-auto px-4 py-32">
        <div>
          <h1 className="text-black mb-6 text-6xl font-bold">
            A better way to track your job applications.
          </h1>
          <p className="text-gray-700 mb-10 text-xl text-center">
            Capture, organize, and manage your job applications with ease.
          </p>
          <div className="flex flex-col items-center gap-4">
            <button>Start for free</button>
            <p>Free Forever. No credit card required.</p>
          </div>
        </div>
      </section>
    </main>
  </div>
  );
}
