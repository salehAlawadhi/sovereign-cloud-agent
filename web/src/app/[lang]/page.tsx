import { getDictionary } from '@/lib/get-dictionary'
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import AiAssistant from '@/components/AiAssistant'
import Contact from '@/components/Contact'

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const dict = await getDictionary(lang as 'en' | 'ar')

  return (
    <>
      <Hero dict={dict} lang={lang} />
      <Services dict={dict} />
      <Contact dict={dict} />
      <AiAssistant dict={dict} lang={lang} />
    </>
  )
}
