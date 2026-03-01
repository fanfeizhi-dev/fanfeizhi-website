export default function Footer() {
  return (
    <footer className="border-t border-border-light px-6 lg:px-12 py-8 flex justify-center">
      <div className="w-full max-w-5xl flex flex-col md:flex-row items-center justify-between text-[10px] text-secondary-text uppercase tracking-widest gap-4">
        <p>© {new Date().getFullYear()} Fanfei Zhi. All Rights Reserved.</p>

      </div>
    </footer>
  );
}
