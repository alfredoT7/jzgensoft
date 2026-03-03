function ContactFooter({ contactData }) {
  return (
    <footer
      id="contacto"
      className="scroll-mt-24 border border-zinc-300 bg-white px-5 py-6 md:px-8 md:py-8"
    >
      <div className="mb-7">
        <p className="mb-3 inline-block border border-zinc-950 px-3 py-[0.3rem] text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-zinc-950">
          {contactData.badge}
        </p>
        <h2 className="font-['League_Spartan'] text-[clamp(1.8rem,3.2vw,3rem)] uppercase leading-[0.95] tracking-[0.01em] text-zinc-950">
          {contactData.title}
        </h2>
        <p className="mt-4 max-w-[85ch] text-base text-zinc-800 md:text-[1.05rem]">
          {contactData.intro}
        </p>
      </div>

      <div className="grid grid-cols-12 gap-4">
        <section className="col-span-12 border border-zinc-300 p-5 md:col-span-6">
          <h3 className="font-['League_Spartan'] text-2xl uppercase tracking-[0.01em] text-zinc-950">
            Contacto
          </h3>
          <ul className="mt-4 space-y-4">
            {contactData.channels.map((channel) => (
              <li
                key={channel.id}
                className="border-b border-zinc-200 pb-3 last:border-none last:pb-0"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-500">
                  {channel.label}
                </p>
                <a
                  href={channel.href}
                  className="mt-1 block text-base font-semibold text-zinc-900 underline-offset-4 hover:underline"
                >
                  {channel.value}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="col-span-12 border border-zinc-300 p-5 md:col-span-6">
          <h3 className="font-['League_Spartan'] text-2xl uppercase tracking-[0.01em] text-zinc-950">
            Ubicacion y horario
          </h3>
          <address className="mt-4 not-italic text-zinc-800">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-500">
              {contactData.location.office}
            </p>
            <p className="mt-1 text-base">{contactData.location.address}</p>
          </address>
          <ul className="mt-4 space-y-2 text-sm text-zinc-700 md:text-base">
            {contactData.schedule.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>
      </div>
    </footer>
  )
}

export default ContactFooter
