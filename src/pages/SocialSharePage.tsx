import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft, Mail } from 'lucide-react'
import { FaDiscord, FaLinkedin, FaYoutube } from "react-icons/fa";

interface SocialCardProps {
  title: string
  description: string
  icon: React.ReactNode
  qrPlaceholder: string
  url: string
}

function SocialCard({ title, description, icon, qrPlaceholder, url }: SocialCardProps) {
  return (
    <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-colors">
      <CardHeader className="pb-2">
        <CardTitle className="text-white flex gap-3 flex-col">
          <span className=" flex items-center gap-2 text-white text-lg font-bold"> {icon}{title}</span>
          <span className="text-slate-400 text-sm">{url}</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-slate-400 text-sm">{description}</p>

        <div className="flex items-center justify-center p-4 bg-white rounded-lg">
          <div className="w-32 h-32 bg-slate-200 rounded flex items-center justify-center text-slate-500 text-xs text-center">
            <img src={qrPlaceholder} alt={title} className="w-full h-full object-contain" />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export function SocialSharePage() {
  const navigate = useNavigate()

  const socialLinks = [
    {
      title: 'Fran Pastor',
      description: 'Conecta conmigo para más contenido sobre desarrollo y IA',
      icon: <FaLinkedin className="h-6 w-6 text-blue-400" />,
      url: 'https://www.linkedin.com/in/fran-pastor-agusti/',
      qrPlaceholder: '/link.png',
    },
    {
      title: 'Discord',
      description: 'Únete a nuestra comunidad de frikardos de la IA.',
      icon: <FaDiscord className="h-6 w-6 text-indigo-400" />,
      qrPlaceholder: '/Discord.png',
      url: 'https://discord.com/invite/j88a6x4fdn',
    },
    {
      title: 'The AI Refactor',
      description: 'El mundo del desarrollo ya no está evolucionando de forma incremental. Está siendo refactorizado.',
      icon: <Mail className="h-6 w-6 text-green-400" />,
      qrPlaceholder: '/theai.png',
      url: 'https://theairefactor.substack.com/',
    },

    {
      title: 'Gurusup_Community',
      description: 'Aqui compartimos todo lo que aprendemos en el dia a dia sobre IA y desarrollo.',
      icon: <FaYoutube className="h-6 w-6 text-red-400" />,
      qrPlaceholder: '/youtube-com.png',
      url: 'https://www.youtube.com/@GuruSupCommunity',
    },
  ]

  return (
    <div className="max-w-4xl mx-auto">
      {/* Congrats header */}
      <div className="text-center mb-8">
        <div className="text-6xl mb-4">🎉</div>
        <h1 className="text-4xl font-bold text-white mb-2">
          ¡Felicidades!
        </h1>
        <p className="text-lg text-slate-400">
          Has completado todos los temas de React Intro.
        </p>
      </div>

      {/* Connect section header */}
      <div className="text-center mb-6">
        <h2 className="text-xl font-semibold text-white mb-2">¡Conectemos!</h2>
        <p className="text-slate-400 text-sm">
          Sígueme en mis redes para más contenido sobre desarrollo e IA
        </p>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-8">
        {socialLinks.map((social) => (
          <SocialCard key={social.title} {...social} />
        ))}
      </div>

      <div className="text-center space-y-4">
        <p className="text-slate-500 text-sm">
          Escanea los códigos QR con tu móvil para acceder rápidamente
        </p>

        <Button
          variant="ghost"
          onClick={() => navigate('/')}
          className="gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver al inicio
        </Button>
      </div>
    </div>
  )
}
