function Navigation({ navigationLinks, onOpenPublish }) {
  return (
    <nav className="sticky top-0 z-30 border-b border-zinc-300 bg-white/90 backdrop-blur">
      <div className="mx-auto w-[min(100%-1.5rem,1100px)] py-4 md:w-[min(100%-3rem,1100px)]">
        <p className="font-['League_Spartan'] text-4xl font-extrabold uppercase leading-none tracking-[0.02em] text-zinc-950 md:text-5xl">
          FLAT CMS
        </p>
        <div className="mt-3 flex items-center gap-5 overflow-x-auto border-t border-zinc-300 pt-3">
          {navigationLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="whitespace-nowrap text-xs font-semibold uppercase tracking-[0.12em] text-zinc-700 transition-colors hover:text-zinc-950"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenPublish}
            className="ml-auto whitespace-nowrap border border-zinc-900 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-zinc-950 transition-colors hover:bg-zinc-950 hover:text-white"
          >
            Publicar
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navigation
