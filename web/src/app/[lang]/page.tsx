import { getDictionary } from '@/lib/get-dictionary'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Services from '@/components/Services'
import WhyChooseUs from '@/components/WhyChooseUs'
import Gallery from '@/components/Gallery'
import Testimonials from '@/components/Testimonials'
import Contact from '@/components/Contact'
import AiAssistant from '@/components/AiAssistant'

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const dict = await getDictionary(lang as 'en' | 'ar')

  return (
    <>
      <Hero lang={lang as 'en' | 'ar'} />
      <About lang={lang as 'en' | 'ar'} dict={dict} />
      <Services lang={lang as 'en' | 'ar'} />
      <WhyChooseUs lang={lang as 'en' | 'ar'} dict={dict} />
      <Gallery lang={lang as 'en' | 'ar'} dict={dict} />
      <Testimonials lang={lang as 'en' | 'ar'} dict={dict} />
      <Contact dict={dict} />
      <AiAssistant dict={dict} lang={lang} />
    </>
  )
}
