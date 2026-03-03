function AccessModal({ isOpen, code, onCodeChange, onClose, onSubmit, error }) {
  if (!isOpen) {
    return null
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 px-4">
      <div className="w-full max-w-md border border-zinc-900 bg-white p-5">
        <h3 className="font-['League_Spartan'] text-3xl uppercase text-zinc-950">
          Acceso de publicacion
        </h3>
        <p className="mt-2 text-sm text-zinc-700">
          Ingresa el codigo para habilitar el panel de administrador.
        </p>
        <form className="mt-4 grid gap-3" onSubmit={onSubmit}>
          <input
            type="password"
            value={code}
            onChange={onCodeChange}
            placeholder="Codigo de acceso"
            className="border border-zinc-300 px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-900"
            required
          />
          {error ? <p className="text-xs text-red-700">{error}</p> : null}
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="border border-zinc-300 px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-zinc-700"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="border border-zinc-900 px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-zinc-950 transition-colors hover:bg-zinc-950 hover:text-white"
            >
              Validar
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AccessModal
