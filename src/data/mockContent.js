export const navigationLinks = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'blog', label: 'Blog' },
  { id: 'novedades', label: 'Novedades' },
  { id: 'comentarios', label: 'Comentarios' },
  { id: 'contacto', label: 'Contacto' },
]

export const aboutSection = {
  badge: 'Flat CMS',
  title: 'SOBRE ESTA PAGINA',
  intro:
    'Este espacio representa la vista publica de un CMS enfocado en noticias y contenido editorial.',
  body: 'Aqui se muestran publicaciones de blog, novedades recientes y un bloque de contacto profesional. La navegacion interna permite recorrer cada seccion sin cambiar de pagina, con una interfaz clara y consistente.',
}

export const blogSection = {
  id: 'blog',
  badge: 'Blog',
  title: 'SECCION DE BLOG',
  intro:
    'Aqui puedes escribir articulos, reflexiones tecnicas, guias y contenido educativo. Esta seccion esta pensada para publicar ideas con contexto, ejemplos y valor practico para tus lectores.',
  cards: [
    {
      id: 'blog-1',
      label: 'Articulo',
      title: 'COMO ESTRUCTURAR CONTENIDO EN UN CMS',
      description:
        'Buenas practicas para escribir contenido claro y reutilizable.',
      body: 'Una estructura consistente mejora lectura, facilita mantenimiento y permite crecer sin rehacer el diseno. Define titulos directos, subtitulos utiles y bloques de texto que ayuden a escanear informacion rapido.',
    },
    {
      id: 'blog-2',
      label: 'Guia',
      title: 'REDACCION ORIENTADA A USUARIO',
      description:
        'Escribe para que el contenido sea facil de entender y accionar.',
      body: 'Prioriza lenguaje simple, evita frases ambiguas y ordena por niveles de importancia. El usuario debe encontrar la idea principal en segundos y luego profundizar sin perder contexto.',
    },
  ],
}

export const newsSection = {
  id: 'novedades',
  badge: 'Novedades',
  title: 'SECCION DE NOVEDADES',
  intro:
    'En esta seccion puedes publicar anuncios, cambios de plataforma y actualizaciones importantes para mantener informada a tu comunidad en tiempo real.',
  cards: [
    {
      id: 'news-1',
      label: 'Actualizacion',
      title: 'LANZAMIENTO DE NUEVA VERSION',
      description:
        'Mejoras en rendimiento, estabilidad y experiencia general.',
      body: 'La nueva version optimiza tiempos de carga y mejora la presentacion de bloques de contenido. Tambien incluye ajustes internos para integrar la parte administrativa del CMS en la siguiente fase.',
    },
    {
      id: 'news-2',
      label: 'Anuncio',
      title: 'MANTENIMIENTO PROGRAMADO',
      description:
        'Ventana tecnica prevista para el fin de semana.',
      body: 'Se realizara mantenimiento preventivo para fortalecer seguridad y continuidad del servicio. El equipo compartira estado y avance durante todo el proceso.',
    },
  ],
}

export const blogCommentsInitial = [
  {
    id: 'global-comment-1',
    author: 'Laura Perez',
    text: 'Me gusta el formato del blog, se entiende rapido.',
  },
  {
    id: 'global-comment-2',
    author: 'Miguel Rojas',
    text: 'Seria bueno incluir mas articulos de analisis tecnico.',
  },
]

export const contactData = {
  badge: 'Contacto',
  title: 'DATOS DE CONTACTO',
  intro:
    'Si necesitas comunicarte, aqui tienes los datos principales y la ubicacion.',
  channels: [
    {
      id: 'mail',
      label: 'Correo',
      value: 'jzeballos581@gmail.com',
      href: 'mailto:jzeballos581@gmail.com',
    },
    {
      id: 'phone',
      label: 'Telefono',
      value: '+591 77777777',
      href: 'tel:+59170045678',
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      value: '+591 77777777',
      href: 'https://wa.me/59177777777',
    },
  ],
  location: {
    office: 'Ubicacion',
    address: 'Calle Ramal María José s/n.* Localidad Cochabamba, Cercado País Bolivia, BO (BOL)',
  },
  schedule: [
    'Lunes a Viernes: 09:00 - 18:00',
    'Sabado: 09:00 - 13:00',
  ],
}



