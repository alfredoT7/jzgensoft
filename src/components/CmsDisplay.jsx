import { useEffect, useState } from 'react'
import {
  aboutSection,
  blogCommentsInitial,
  blogSection,
  contactData,
  navigationLinks,
  newsSection,
} from '../data/mockContent'
import {
  insertRow,
  isSupabaseConfigured,
  selectRows,
  uploadPublicImage,
} from '../lib/supabaseRest'
import AccessModal from './cms/AccessModal'
import AdminPanel from './cms/AdminPanel'
import CommentSection from './cms/CommentSection'
import ContactFooter from './cms/ContactFooter'
import ContentSection from './cms/ContentSection'
import Navigation from './cms/Navigation'

const ADMIN_CODE = '123456'

export function CmsDisplay() {
  const [blogCards, setBlogCards] = useState(blogSection.cards)
  const [newsCards, setNewsCards] = useState(newsSection.cards)
  const [comments, setComments] = useState(blogCommentsInitial)
  const [commentForm, setCommentForm] = useState({ author: '', text: '' })
  const [adminForm, setAdminForm] = useState({
    section: 'blog',
    label: '',
    title: '',
    description: '',
    body: '',
    imageFile: null,
  })
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [accessCode, setAccessCode] = useState('')
  const [accessError, setAccessError] = useState('')
  const [isAdminEnabled, setIsAdminEnabled] = useState(false)
  const [adminMessage, setAdminMessage] = useState('')
  const [syncMessage, setSyncMessage] = useState(
    isSupabaseConfigured
      ? ''
      : 'Modo local: configura VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY para guardar datos en la nube.'
  )

  useEffect(() => {
    if (!isSupabaseConfigured) {
      return
    }

    const loadData = async () => {
      try {
        const [blogs, novedades, commentsRows] = await Promise.all([
          selectRows('blogs', 'order=created_at.desc'),
          selectRows('novedades', 'order=created_at.desc'),
          selectRows('comments', 'order=created_at.desc'),
        ])

        if (Array.isArray(blogs) && blogs.length > 0) {
          setBlogCards(
            blogs.map((row) => ({
              id: row.id,
              label: row.label,
              title: row.title,
              description: row.description,
              body: row.body,
              imageUrl: row.image_url || '',
            }))
          )
        }

        if (Array.isArray(novedades) && novedades.length > 0) {
          setNewsCards(
            novedades.map((row) => ({
              id: row.id,
              label: row.label,
              title: row.title,
              description: row.description,
              body: row.body,
              imageUrl: row.image_url || '',
            }))
          )
        }

        if (Array.isArray(commentsRows) && commentsRows.length > 0) {
          setComments(
            commentsRows.map((row) => ({
              id: row.id,
              author: row.author,
              text: row.text,
            }))
          )
        }

        setSyncMessage('')
      } catch {
        setSyncMessage(
          'No se pudo leer Supabase. Revisa tablas/politicas RLS. Se mantiene modo local.'
        )
      }
    }

    loadData()
  }, [])

  const handleFormChange = (setter) => (event) => {
    const { name, value, files } = event.target
    if (name === 'imageFile') {
      setter((prev) => ({ ...prev, imageFile: files?.[0] || null }))
      return
    }
    setter((prev) => ({ ...prev, [name]: value }))
  }

  const addComment = (event) => {
    event.preventDefault()
    const author = commentForm.author.trim()
    const text = commentForm.text.trim()
    if (!author || !text) {
      return
    }
    const localComment = { id: `comment-${Date.now()}`, author, text }
    setComments((prev) => [localComment, ...prev])
    setCommentForm({ author: '', text: '' })

    if (!isSupabaseConfigured) {
      return
    }

    insertRow('comments', { author, text })
      .then((saved) => {
        if (!saved?.id) {
          return
        }
        setComments((prev) =>
          prev.map((item) =>
            item.id === localComment.id ? { ...item, id: saved.id } : item
          )
        )
      })
      .catch(() => {
        setSyncMessage('No se pudo guardar el comentario en Supabase.')
      })
  }

  const openPublishFlow = () => {
    if (isAdminEnabled) {
      document.getElementById('admin')?.scrollIntoView({ behavior: 'smooth' })
      return
    }
    setIsModalOpen(true)
    setAccessError('')
  }

  const validateAccessCode = (event) => {
    event.preventDefault()
    if (accessCode.trim() !== ADMIN_CODE) {
      setAccessError('Codigo incorrecto. Intenta nuevamente.')
      return
    }
    setIsAdminEnabled(true)
    setIsModalOpen(false)
    setAccessCode('')
    setAccessError('')
    requestAnimationFrame(() => {
      document.getElementById('admin')?.scrollIntoView({ behavior: 'smooth' })
    })
  }

  const publishFromAdmin = async (event) => {
    event.preventDefault()
    const label = adminForm.label.trim()
    const title = adminForm.title.trim()
    const description = adminForm.description.trim()
    const body = adminForm.body.trim()

    if (!label || !title || !description || !body) {
      return
    }

    let imageUrl = ''
    if (adminForm.imageFile && isSupabaseConfigured) {
      try {
        imageUrl = await uploadPublicImage(
          'blog-media',
          adminForm.imageFile,
          adminForm.section
        )
      } catch {
        setSyncMessage(
          'No se pudo subir la imagen. Publica de nuevo o revisa el bucket/politicas.'
        )
      }
    }

    const newCard = {
      id: `${adminForm.section}-${Date.now()}`,
      label,
      title,
      description,
      body,
      imageUrl,
    }

    if (adminForm.section === 'blog') {
      setBlogCards((prev) => [newCard, ...prev])
    } else {
      setNewsCards((prev) => [newCard, ...prev])
    }

    setAdminMessage('Contenido publicado correctamente.')
    setAdminForm((prev) => ({
      ...prev,
      label: '',
      title: '',
      description: '',
      body: '',
      imageFile: null,
    }))

    if (!isSupabaseConfigured) {
      return
    }

    const table = adminForm.section === 'blog' ? 'blogs' : 'novedades'
    insertRow(table, {
      label,
      title,
      description,
      body,
      image_url: imageUrl || null,
    })
      .then((saved) => {
        if (!saved?.id) {
          return
        }
        if (adminForm.section === 'blog') {
          setBlogCards((prev) =>
            prev.map((item) =>
              item.id === newCard.id
                ? { ...item, id: saved.id, imageUrl: saved.image_url || imageUrl }
                : item
            )
          )
        } else {
          setNewsCards((prev) =>
            prev.map((item) =>
              item.id === newCard.id
                ? { ...item, id: saved.id, imageUrl: saved.image_url || imageUrl }
                : item
            )
          )
        }
      })
      .catch(() => {
        setSyncMessage('No se pudo guardar la publicacion en Supabase.')
      })
  }

  const handleAdminLogout = () => {
    setIsAdminEnabled(false)
    setAdminMessage('')
  }

  return (
    <>
      <Navigation
        navigationLinks={navigationLinks}
        onOpenPublish={openPublishFlow}
      />
      <AccessModal
        isOpen={isModalOpen}
        code={accessCode}
        onCodeChange={(event) => setAccessCode(event.target.value)}
        onClose={() => {
          setIsModalOpen(false)
          setAccessCode('')
          setAccessError('')
        }}
        onSubmit={validateAccessCode}
        error={accessError}
      />
      <main className="mx-auto grid w-[min(100%-1.5rem,1100px)] gap-10 py-10 md:w-[min(100%-3rem,1100px)] md:py-14">
        {syncMessage ? (
          <section className="border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-700">
            {syncMessage}
          </section>
        ) : null}
        <header
          id="inicio"
          className="scroll-mt-28 border border-zinc-300 bg-white px-5 py-6 md:px-8 md:py-10"
        >
          <p className="mb-4 inline-block border border-zinc-950 px-3 py-[0.3rem] text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-zinc-950">
            {aboutSection.badge}
          </p>
          <h1 className="font-['League_Spartan'] text-[clamp(2.5rem,5vw,4.35rem)] uppercase leading-[0.95] tracking-[0.01em] text-zinc-950">
            {aboutSection.title}
          </h1>
          <p className="mt-4 max-w-[78ch] text-[clamp(1rem,1.2vw,1.35rem)] text-zinc-900">
            {aboutSection.intro}
          </p>
          <p className="mt-4 max-w-[80ch] text-base text-zinc-800 md:text-[1.05rem]">
            {aboutSection.body}
          </p>
        </header>

        <ContentSection
          id={blogSection.id}
          badge={blogSection.badge}
          title={blogSection.title}
          intro={blogSection.intro}
          cards={blogCards}
        />

        <ContentSection
          id={newsSection.id}
          badge={newsSection.badge}
          title={newsSection.title}
          intro={newsSection.intro}
          cards={newsCards}
        />

        <CommentSection
          title="Comentarios del blog"
          comments={comments}
          onSubmit={addComment}
          form={commentForm}
          onFormChange={handleFormChange(setCommentForm)}
        />

        {isAdminEnabled ? (
          <AdminPanel
            form={adminForm}
            onChange={handleFormChange(setAdminForm)}
            onSubmit={publishFromAdmin}
            message={adminMessage}
            onLogout={handleAdminLogout}
          />
        ) : null}

        <ContactFooter contactData={contactData} />
      </main>
    </>
  )
}
