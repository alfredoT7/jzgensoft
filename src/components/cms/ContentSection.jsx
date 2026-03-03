import ContentCard from './ContentCard'

function ContentSection({ id, badge, title, intro, cards }) {
  return (
    <section id={id} className="scroll-mt-28">
      <header className="border border-zinc-300 bg-white px-5 py-6 md:px-8 md:py-7">
        <p className="mb-3 inline-block border border-zinc-950 px-3 py-[0.3rem] text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-zinc-950">
          {badge}
        </p>
        <h2 className="font-['League_Spartan'] text-[clamp(1.8rem,3.2vw,3.2rem)] uppercase leading-[0.95] tracking-[0.01em] text-zinc-950">
          {title}
        </h2>
        <p className="mt-4 max-w-[85ch] text-base text-zinc-800 md:text-[1.05rem]">
          {intro}
        </p>
      </header>
      <div className="mt-4 grid grid-cols-12 gap-4">
        {cards.map((card) => (
          <ContentCard
            key={card.id}
            label={card.label}
            title={card.title}
            description={card.description}
            body={card.body}
            imageUrl={card.imageUrl}
          />
        ))}
      </div>
    </section>
  )
}

export default ContentSection
