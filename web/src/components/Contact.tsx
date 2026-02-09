import { Phone, MessageSquare } from 'lucide-react'
import settings from '@/data/settings.json'

export default function Contact({ dict }: { dict: any }) {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{dict.contact.title}</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">{dict.contact.subtitle}</p>
        </div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-gray-50 p-8 rounded-xl shadow-sm border border-gray-100">
                <form className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">{dict.contact.nameLabel}</label>
                        <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">{dict.contact.phoneLabel}</label>
                        <input type="tel" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">{dict.contact.messageLabel}</label>
                        <textarea rows={4} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"></textarea>
                    </div>
                    <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition">
                        {dict.contact.submit}
                    </button>
                </form>
            </div>

            <div className="flex flex-col justify-center space-y-6">
                <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 text-center">
                    <h3 className="text-xl font-bold text-blue-900 mb-4">{dict.contact.callUs}</h3>
                    <p className="text-gray-600 mb-6" dir="ltr">{settings.contact.phone}</p>
                    <a href={`tel:${settings.contact.phone}`} className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition w-full justify-center">
                        <Phone size={20} />
                        {dict.contact.callUs}
                    </a>
                </div>

                <div className="bg-green-50 p-6 rounded-xl border border-green-100 text-center">
                    <h3 className="text-xl font-bold text-green-900 mb-4">{dict.contact.whatsapp}</h3>
                    <p className="text-gray-600 mb-6" dir="ltr">{settings.contact.whatsapp}</p>
                    <a href={`https://wa.me/966${settings.contact.whatsapp.substring(1)}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition w-full justify-center">
                        <MessageSquare size={20} />
                        {dict.contact.whatsapp}
                    </a>
                </div>
            </div>
        </div>
      </div>
    </section>
  )
}
