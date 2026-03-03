function ContentCard({ label, title, description, body, imageUrl }) {
  return (
    <article className="col-span-12 min-h-[235px] border border-zinc-300 bg-white p-5 md:col-span-6">
      {imageUrl ? (
        <div className="mb-4 h-44 w-full overflow-hidden border border-zinc-300 bg-zinc-100">
          <img
            src={imageUrl}
            alt={title}
            className="h-full w-full object-cover grayscale"
            loading="lazy"
          />
        </div>
      ) : null}
      <p className="mb-3 text-[0.72rem] font-bold uppercase tracking-[0.13em] text-zinc-900">
        {label}
      </p>
      <h3 className="font-['League_Spartan'] text-[1.45rem] uppercase tracking-[0.01em] text-zinc-950">
        {title}
      </h3>
      <p className="mt-3 text-sm font-medium text-zinc-600 md:text-base">
        {description}
      </p>
      <p className="mt-3 text-[0.98rem] text-zinc-800">{body}</p>
    </article>
  )
}

export default ContentCard
