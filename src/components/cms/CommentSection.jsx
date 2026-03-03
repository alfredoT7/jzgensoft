function CommentSection({ title, comments, onSubmit, form, onFormChange }) {
  return (
    <section
      id="comentarios"
      className="scroll-mt-28 border border-zinc-300 bg-white p-5"
    >
      <h3 className="font-['League_Spartan'] text-2xl uppercase tracking-[0.01em] text-zinc-950">
        {title}
      </h3>
      <form className="mt-4 grid gap-3 md:grid-cols-12" onSubmit={onSubmit}>
        <input
          type="text"
          name="author"
          value={form.author}
          onChange={onFormChange}
          placeholder="Tu nombre"
          className="md:col-span-3 border border-zinc-300 px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-900"
          required
        />
        <input
          type="text"
          name="text"
          value={form.text}
          onChange={onFormChange}
          placeholder="Escribe tu comentario"
          className="md:col-span-7 border border-zinc-300 px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-900"
          required
        />
        <button
          type="submit"
          className="md:col-span-2 border border-zinc-900 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-zinc-950 transition-colors hover:bg-zinc-950 hover:text-white"
        >
          Publicar
        </button>
      </form>
      <div className="mt-4 space-y-3">
        {comments.map((comment) => (
          <article key={comment.id} className="border border-zinc-200 p-3">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-500">
              {comment.author}
            </p>
            <p className="mt-1 text-sm text-zinc-800 md:text-base">
              {comment.text}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default CommentSection
