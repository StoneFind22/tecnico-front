import LeadForm from '@/components/LeadForm';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
            Cursos <span className="text-indigo-600">ENCAP</span>
          </h1>
          <p className="mt-3 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
            Regístrate para recibir información sobre nuestros cursos especializados.
          </p>
        </div>

        <div className="flex justify-center">
          <LeadForm />
        </div>
      </div>
    </main>
  );
}