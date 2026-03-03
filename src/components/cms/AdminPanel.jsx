function AdminPanel({ form, onChange, onSubmit, message, onLogout }) {
  return (
    <section
      id="admin"
      className="scroll-mt-28 border border-zinc-900 bg-white p-5 md:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="mb-3 inline-block border border-zinc-950 px-3 py-[0.3rem] text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-zinc-950">
            Admin
          </p>
          <h2 className="font-['League_Spartan'] text-[clamp(1.8rem,3.2vw,3rem)] uppercase leading-[0.95] tracking-[0.01em] text-zinc-950">
            Panel de publicacion
          </h2>
        </div>
        <button
          type="button"
          onClick={onLogout}
          className="border border-zinc-900 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-zinc-950 transition-colors hover:bg-zinc-950 hover:text-white"
        >
          Salir
        </button>
      </div>
      <p className="mt-3 max-w-[80ch] text-sm text-zinc-700 md:text-base">
        Persona habil para publicar: selecciona la seccion y completa los
        campos para crear una nueva tarjeta en Blog o Novedades.
      </p>
      <form className="mt-5 grid grid-cols-12 gap-3" onSubmit={onSubmit}>
        <select
          name="section"
          value={form.section}
          onChange={onChange}
          className="col-span-12 border border-zinc-300 px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-900 md:col-span-3"
        >
          <option value="blog">Blog</option>
          <option value="novedades">Novedades</option>
        </select>
        <input
          type="text"
          name="label"
          value={form.label}
          onChange={onChange}
          placeholder="Etiqueta"
          className="col-span-12 border border-zinc-300 px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-900 md:col-span-3"
          required
        />
        <input
          type="text"
          name="title"
          value={form.title}
          onChange={onChange}
          placeholder="Titulo"
          className="col-span-12 border border-zinc-300 px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-900 md:col-span-6"
          required
        />
        <input
          type="text"
          name="description"
          value={form.description}
          onChange={onChange}
          placeholder="Descripcion corta"
          className="col-span-12 border border-zinc-300 px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-900"
          required
        />
        <textarea
          name="body"
          value={form.body}
          onChange={onChange}
          placeholder="Contenido principal"
          rows={4}
          className="col-span-12 border border-zinc-300 px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-900"
          required
        />
        <input
          type="file"
          name="imageFile"
          accept="image/*"
          onChange={onChange}
          className="col-span-12 border border-zinc-300 px-3 py-2 text-sm text-zinc-900 file:mr-3 file:border-0 file:bg-zinc-200 file:px-3 file:py-1 file:text-xs file:font-semibold file:uppercase file:tracking-[0.12em]"
        />
        <button
          type="submit"
          className="col-span-12 justify-self-start border border-zinc-900 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-zinc-950 transition-colors hover:bg-zinc-950 hover:text-white"
        >
          Publicar contenido
        </button>
      </form>
      {message ? <p className="mt-3 text-sm text-zinc-700">{message}</p> : null}
    </section>
  )
}

export default AdminPanel
