import { LinkCard } from "@/components/link-card";
import { SocialLinks } from "@/components/social-links";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  const links = [
    {
      title: "Página de Informações",
      // description: "Aprenda estratégias avançadas de marketing digital do zero",
      url: "https://pvaescolatecnica.com.br/?fbclid=PAdGRleANeV45leHRuA2FlbQIxMQABpxZ5PAQaVoXnN1KN0T9FRRV5l_v_e68q4nVP_B_1Lo9CrdfheIC5hIZacgSC_aem_cBxgHk-bvvZngiXdc0zkGw",
      icon: "🎯",
      featured: true,
    },
    {
      title: "Contato",
      // description: "Sessão de 30 minutos para analisar seu negócio",
      url: "https://wa.me/5522999999318?text=Ol%C3%A1%2C%20gostaria%20de%20saber%20sobre%20os%20cursos%20dispon%C3%ADveis",
      icon: "📞",
    },
  ];

  return (
    <main className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Profile Section */}
        <div className="flex flex-col items-center text-center mb-8">
          <Avatar className="w-28 h-28 mb-4 ring-4 ring-primary/20">
            <AvatarImage src="/logo.jpg" alt="Instrutor" />
            <AvatarFallback className="text-2xl bg-primary text-primary-foreground">
              AC
            </AvatarFallback>
          </Avatar>

          <div className="flex items-center gap-2 mb-2">
            <h1 className="text-3xl font-bold text-foreground">
              PVA - Escola Técnica
            </h1>
            {/* <Badge
              variant="secondary"
              className="bg-primary/20 text-primary border-primary/30"
            >
              Verificado
            </Badge> */}
          </div>

          <p className="text-muted-foreground text-lg leading-relaxed max-w-lg mb-4">
            🎓 PVA ESCOLA TÉCNICA Educar é preparar para o futuro. Formamos
            profissionais qualificados com excelência, ética e propósito. 🔹
            Conhecimento que transforma.
          </p>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <span className="text-primary font-semibold">500+</span>
              <span>Alunos</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-muted-foreground/50" />
            <div className="flex items-center gap-1">
              <span className="text-primary font-semibold">4.9</span>
              <span>Avaliação</span>
            </div>
            {/* <div className="w-1 h-1 rounded-full bg-muted-foreground/50" /> */}
            {/* <div className="flex items-center gap-1">
              <span className="text-primary font-semibold">50+</span>
              <span>Cursos</span>
            </div> */}
          </div>
        </div>

        {/* Links Section */}
        <div className="space-y-4 mb-8">
          {links.map((link, index) => (
            <LinkCard key={index} {...link} />
          ))}
        </div>

        {/* Social Links */}
        <SocialLinks />

        {/* Footer */}
        <footer className="text-center mt-12 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground">
            © 2025 Academia de Cursos. Todos os direitos reservados.
          </p>
        </footer>
      </div>
    </main>
  );
}
