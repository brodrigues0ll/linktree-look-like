import { Button } from "@/components/ui/button"
import { Instagram, Youtube, Linkedin, Mail } from "lucide-react"

export function SocialLinks() {
  const socials = [
    {
      name: "Instagram",
      icon: Instagram,
      url: "https://instagram.com",
      color: "hover:text-pink-500",
    },
    {
      name: "YouTube",
      icon: Youtube,
      url: "https://youtube.com",
      color: "hover:text-red-500",
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      url: "https://linkedin.com",
      color: "hover:text-blue-500",
    },
    {
      name: "Email",
      icon: Mail,
      url: "mailto:contato@exemplo.com",
      color: "hover:text-primary",
    },
  ]

  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-sm text-muted-foreground font-medium">Siga nas redes sociais</p>
      <div className="flex items-center gap-3">
        {socials.map((social) => (
          <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer" aria-label={social.name}>
            <Button
              variant="outline"
              size="icon"
              className={`rounded-full border-border hover:border-primary/50 transition-all duration-300 ${social.color}`}
            >
              <social.icon className="w-5 h-5" />
            </Button>
          </a>
        ))}
      </div>
    </div>
  )
}
