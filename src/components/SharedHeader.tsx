export default function SharedHeader({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="relative w-full rounded-[40px] h-[300px] overflow-hidden mt-4 shadow-sm ring-1 ring-black/5 isolate flex items-center justify-center">
      <div className="absolute inset-0 z-0 bg-[#F3F0FF] overflow-hidden">
        <div className="absolute top-[-50%] right-[-10%] w-[600px] h-[600px] rounded-full bg-gradient-to-b from-purple-300 via-indigo-300 to-transparent blur-[100px] opacity-40 mix-blend-multiply"></div>
        <div className="absolute bottom-[-50%] left-[-10%] w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-violet-400 via-fuchsia-200 to-blue-200 blur-[80px] opacity-30 mix-blend-multiply"></div>
      </div>

      <div className="relative z-10 text-center px-6">
        <h1 className="text-4xl sm:text-5xl font-semibold text-gray-900 tracking-tighter mb-4 animate-fade-in-up">
          {title}
        </h1>
        {description && (
          <p className="text-lg text-gray-600 max-w-2xl mx-auto animate-fade-in-up delay-100">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
