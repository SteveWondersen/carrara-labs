export default function Header() {
  return (
    <header className="w-full py-8 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <a 
          href="https://carrara.is" 
          className="font-serif text-2xl font-bold text-carrara-dark hover:opacity-70 transition-opacity"
        >
          Carrara
        </a>
      </div>
    </header>
  );
}
