import Image from "next/image";
import {
  ArrowRight,
  CalendarDays,
  Camera,
  Check,
  CirclePlay,
  Egg,
  Heart,
  Leaf,
  LockKeyhole,
  Mail,
  MapPin,
  MessageCircle,
  PackageCheck,
  RefreshCw,
  ShieldCheck,
  Sprout,
  Star,
  Truck,
  Users,
} from "lucide-react";

import { Button } from "@/shared/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";

const navItems = [
  { label: "Planos", href: "#planos" },
  { label: "Como funciona", href: "#como-funciona" },
  { label: "Origem", href: "#origem" },
  { label: "Produtores", href: "#produtores" },
  { label: "Perguntas", href: "#perguntas" },
];

const heroBenefits = [
  {
    title: "Dados protegidos",
    description: "Compra 100% segura",
    icon: ShieldCheck,
  },
  {
    title: "Ovos selecionados",
    description: "Qualidade premium",
    icon: Leaf,
  },
  {
    title: "Entrega garantida",
    description: "No dia combinado",
    icon: Truck,
  },
];

const featureCards = [
  {
    title: "Entrega programada",
    description: "Você escolhe a frequência e recebe sempre.",
    link: "Saiba mais",
    icon: CalendarDays,
  },
  {
    title: "Origem local",
    description: "Direto de produtores de Cacoal-RO.",
    link: "Saiba mais",
    icon: MapPin,
  },
  {
    title: "Qualidade premium",
    description: "Ovos caipiras, frescos e selecionados.",
    link: "Saiba mais",
    icon: Leaf,
  },
  {
    title: "Para sua família",
    description: "Mais saúde, praticidade e bem-estar.",
    link: "Saiba mais",
    icon: Heart,
  },
];

const steps = [
  {
    title: "Escolha um plano",
    description: "Selecione o plano ideal para sua rotina.",
    icon: PackageCheck,
  },
  {
    title: "Defina a frequência",
    description: "Semanal, quinzenal ou mensal.",
    icon: CalendarDays,
  },
  {
    title: "Receba em casa",
    description: "Entregamos no dia combinado.",
    icon: Truck,
  },
  {
    title: "Renovação automática",
    description: "Seu plano se renova e você não precisa se preocupar.",
    icon: RefreshCw,
  },
];

const plans = [
  {
    name: "Essencial",
    eggs: "30 ovos por mês",
    price: "59",
    description: "Ideal para casas e pequenas famílias.",
    features: [
      "Ovos caipiras selecionados",
      "Entrega semanal",
      "Suporte via WhatsApp",
    ],
  },
  {
    name: "Família",
    eggs: "60 ovos por mês",
    price: "89",
    description: "Perfeito para famílias de 3 a 5 pessoas.",
    featured: true,
    features: [
      "Ovos caipiras selecionados",
      "Entrega semanal",
      "Brinde exclusivo",
      "Suporte prioritario",
    ],
  },
  {
    name: "Chef",
    eggs: "90 ovos por mês",
    price: "129",
    description: "Para quem ama cozinhar e receber bem.",
    features: [
      "Ovos caipiras selecionados",
      "Entrega semanal",
      "Brinde exclusivo",
      "Suporte prioritario",
    ],
  },
];

const stats = [
  { value: "+15.000", label: "ovos entregues", icon: Egg },
  { value: "300+", label: "famílias atendidas", icon: Users },
  { value: "98%", label: "clientes renovam", icon: RefreshCw },
  { value: "4,9", label: "avaliação média", icon: Star },
];

const originBenefits = [
  {
    title: "Criação livre",
    description: "Ambiente natural",
    icon: Leaf,
  },
  {
    title: "Alimentação balanceada",
    description: "Sem aditivos",
    icon: Sprout,
  },
  {
    title: "Mais qualidade",
    description: "Mais sabor",
    icon: Heart,
  },
];

const testimonials = [
  {
    name: "Ana Paula",
    role: "Assinante Essencial",
    quote:
      "A entrega virou parte da rotina. Os ovos chegam lindos, frescos e sem eu precisar lembrar da compra.",
  },
  {
    name: "Marcos Lima",
    role: "Assinante Família",
    quote:
      "A qualidade é muito acima do mercado. Dá para sentir no sabor e no cuidado da entrega.",
  },
  {
    name: "Carla Souza",
    role: "Assinante Chef",
    quote:
      "Uso muito para receitas e café da manhã. Ter previsibilidade mudou completamente a semana.",
  },
];

const faqs = [
  {
    question: "Posso cancelar quando quiser?",
    answer:
      "Sim. A assinatura não tem fidelidade e pode ser cancelada antes da próxima renovação.",
  },
  {
    question: "Como escolho a frequência de entrega?",
    answer:
      "No momento da assinatura, você escolhe a frequência ideal: semanal, quinzenal ou mensal.",
  },
  {
    question: "Os ovos são de produtores locais?",
    answer:
      "Sim. A curadoria prioriza granjas parceiras de Cacoal-RO e região, com foco em origem e frescor.",
  },
  {
    question: "A entrega tem custo extra?",
    answer:
      "Os planos já consideram a entrega local programada dentro da área atendida.",
  },
];

function Logo() {
  return (
    <a className="gl-logo" href="#top" aria-label="Gema Life">
      <span className="gl-logo-symbol" aria-hidden="true">
        <Egg />
      </span>
      <span className="gl-logo-text">
        <strong>Gema Life</strong>
        <small>Assinatura premium</small>
      </span>
    </a>
  );
}

export default function Home() {
  return (
    <main id="top" className="gl-page">
      <header className="gl-nav">
        <div className="gl-container gl-nav-inner">
          <Logo />

          <nav className="gl-menu" aria-label="Principal">
            {navItems.map((item) => (
              <a key={item.href} className="gl-nav-link" href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="gl-nav-actions">
            <a className="gl-login" href="#perguntas">
              Entrar
            </a>
            <Button asChild size="sm" className="gl-btn gl-btn-primary gl-nav-cta">
              <a href="#planos">
                Assinar agora
                <ArrowRight data-icon="inline-end" />
              </a>
            </Button>
          </div>
        </div>
      </header>

      <section className="gl-hero gl-container" aria-labelledby="hero-title">
        <div className="gl-hero-copy">
          <p className="gl-label">Assinatura premium</p>
          <h1 id="hero-title" className="gl-hero-title gl-serif">
            Sua casa nunca mais fica <span>sem ovos.</span>
          </h1>
          <p className="gl-hero-text">
            Receba ovos selecionados, frescos e entregues automaticamente, na
            frequência ideal para sua família.
          </p>

          <div className="gl-actions">
            <Button asChild size="lg" className="gl-btn gl-btn-primary">
              <a href="#planos">
                Quero assinar agora
                <ArrowRight data-icon="inline-end" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="gl-btn gl-btn-secondary">
              <a href="#como-funciona">
                Como funciona
                <CirclePlay data-icon="inline-end" />
              </a>
            </Button>
          </div>

          <div className="gl-hero-benefits" aria-label="Beneficios">
            {heroBenefits.map((benefit) => (
              <div className="gl-hero-benefit" key={benefit.title}>
                <benefit.icon aria-hidden="true" />
                <span>
                  <strong>{benefit.title}</strong>
                  <small>{benefit.description}</small>
                </span>
              </div>
            ))}
          </div>

          <div className="gl-proof">
            <span aria-label="5 estrelas">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} fill="currentColor" aria-hidden="true" />
              ))}
            </span>
            <p>Mais de 300 famílias atendidas.</p>
          </div>
        </div>

        <div className="gl-hero-media" aria-label="Ovos frescos em tigela artesanal">
          <Image
            src="/gema-life-hero-photo.png"
            alt="Tigela de ceramica com ovos frescos marrons e brancos sobre linho"
            width={1048}
            height={730}
            priority
            className="gl-hero-image"
          />
        </div>
      </section>

      <section className="gl-feature-strip gl-container" aria-label="Diferenciais">
        <div className="gl-feature-grid">
          {featureCards.map((feature) => (
            <Card key={feature.title} className="gl-card gl-feature-card">
              <CardHeader className="gl-card-header">
                <span className="gl-icon-ring">
                  <feature.icon aria-hidden="true" />
                </span>
              </CardHeader>
              <CardContent className="gl-card-body">
                <CardTitle className="gl-card-title">{feature.title}</CardTitle>
                <CardDescription className="gl-card-description">
                  {feature.description}
                </CardDescription>
              </CardContent>
              <CardFooter className="gl-card-footer">
                <a className="gl-card-link" href="#como-funciona">
                  {feature.link}
                  <ArrowRight aria-hidden="true" />
                </a>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      <section id="como-funciona" className="gl-section gl-how">
        <div className="gl-container">
          <div className="gl-section-heading gl-section-heading-center">
            <p className="gl-label">Como funciona</p>
            <h2 className="gl-serif">Simples, prático e automático.</h2>
          </div>

          <div className="gl-timeline">
            {steps.map((step, index) => (
              <article className="gl-step" key={step.title}>
                <span className="gl-step-number">{index + 1}</span>
                <span className="gl-step-icon">
                  <step.icon aria-hidden="true" />
                </span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="planos" className="gl-section gl-plans">
        <div className="gl-container">
          <div className="gl-plans-head">
            <div className="gl-section-heading">
              <p className="gl-label">Planos</p>
              <h2 className="gl-serif">Escolha o plano ideal para você.</h2>
            </div>
            <div className="gl-plan-note">
              <Check aria-hidden="true" />
              Sem fidelidade. Cancele quando quiser.
            </div>
          </div>

          <div className="gl-plan-grid">
            {plans.map((plan) => (
              <Card
                key={plan.name}
                className={plan.featured ? "gl-card gl-plan-card gl-plan-card-featured" : "gl-card gl-plan-card"}
              >
                {plan.featured ? (
                  <span className="gl-plan-badge">
                    <Star fill="currentColor" aria-hidden="true" />
                    Mais escolhido
                  </span>
                ) : null}
                <CardHeader className="gl-plan-header">
                  <CardTitle className="gl-serif gl-plan-name">
                    {plan.name}
                  </CardTitle>
                  <CardDescription className="gl-plan-eggs">
                    {plan.eggs}
                  </CardDescription>
                </CardHeader>
                <CardContent className="gl-plan-content">
                  <p className="gl-price">
                    <span>R$</span> {plan.price}
                    <small>,00 /mês</small>
                  </p>
                  <p className="gl-plan-description">{plan.description}</p>
                  <ul className="gl-check-list">
                    {plan.features.map((feature) => (
                      <li key={feature}>
                        <Check aria-hidden="true" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="gl-plan-footer">
                  <Button
                    asChild
                    className={plan.featured ? "gl-btn gl-btn-gold gl-plan-button" : "gl-btn gl-btn-outline gl-plan-button"}
                  >
                    <a href="#perguntas">
                      Assinar plano
                      <ArrowRight data-icon="inline-end" />
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          <div className="gl-stats">
            {stats.map((stat) => (
              <div className="gl-stat" key={stat.label}>
                <stat.icon aria-hidden="true" />
                <p>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="origem" className="gl-section gl-origin">
        <div className="gl-container gl-origin-grid">
          <div className="gl-origin-copy">
            <p className="gl-label">Origem</p>
            <h2 className="gl-serif">
              Direto de produtores de <span>Cacoal-RO.</span>
            </h2>
            <p>
              Trabalhamos com granjas locais que seguem rígidos padrões de
              qualidade e bem-estar animal.
            </p>
            <Button asChild className="gl-btn gl-btn-primary">
              <a href="#produtores">
                Conheça nossos produtores
                <ArrowRight data-icon="inline-end" />
              </a>
            </Button>
          </div>

          <div id="produtores" className="gl-origin-media">
            <Image
              src="/gema-life-producer-photo.png"
              alt="Produtor local segurando uma galinha em uma granja ao pôr do sol"
              width={740}
              height={320}
              className="gl-origin-image"
            />
            <div className="gl-origin-panel">
              {originBenefits.map((benefit) => (
                <div className="gl-origin-benefit" key={benefit.title}>
                  <benefit.icon aria-hidden="true" />
                  <span>
                    <strong>{benefit.title}</strong>
                    <small>{benefit.description}</small>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="gl-section gl-testimonials">
        <div className="gl-container">
          <div className="gl-section-heading gl-section-heading-center">
            <h2 className="gl-serif">O que nossos assinantes dizem</h2>
          </div>

          <div className="gl-testimonial-grid">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.name} className="gl-card gl-testimonial-card">
                <CardHeader className="gl-testimonial-header">
                  <span className="gl-avatar" aria-hidden="true">
                    {testimonial.name.slice(0, 1)}
                  </span>
                  <div>
                    <CardTitle className="gl-testimonial-name">
                      {testimonial.name}
                    </CardTitle>
                    <CardDescription className="gl-testimonial-role">
                      {testimonial.role}
                    </CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="gl-testimonial-content">
                  <span className="gl-stars" aria-label="5 estrelas">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star key={index} fill="currentColor" aria-hidden="true" />
                    ))}
                  </span>
                  <p>{testimonial.quote}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="perguntas" className="gl-section gl-faq-section">
        <div className="gl-container gl-faq-grid">
          <div className="gl-section-heading">
            <p className="gl-label">Perguntas</p>
            <h2 className="gl-serif">Dúvidas frequentes</h2>
            <p>
              Tudo que você precisa saber antes de colocar os ovos frescos na
              rotina da casa.
            </p>
          </div>
          <div className="gl-faq-list">
            {faqs.map((faq) => (
              <details className="gl-faq" key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <footer className="gl-footer">
        <div className="gl-container">
          <div className="gl-footer-main">
            <div className="gl-footer-brand">
              <Logo />
              <p>Sua casa merece ovos frescos. Sua rotina merece leveza.</p>
              <div className="gl-socials" aria-label="Redes sociais">
                <a href="#top" aria-label="Instagram">
                  <Camera />
                </a>
                <a href="#top" aria-label="WhatsApp">
                  <MessageCircle />
                </a>
                <a href="mailto:contato@gemalife.com" aria-label="Email">
                  <Mail />
                </a>
              </div>
            </div>

            <div className="gl-footer-links">
              <h3>Produtos</h3>
              <a href="#planos">Planos</a>
              <a href="#como-funciona">Como funciona</a>
              <a href="#origem">Origem</a>
              <a href="#produtores">Entrega</a>
            </div>

            <div className="gl-footer-links">
              <h3>Empresa</h3>
              <a href="#top">Sobre nós</a>
              <a href="#produtores">Produtores</a>
              <a href="#top">Blog</a>
              <a href="mailto:contato@gemalife.com">Contato</a>
            </div>

            <div className="gl-footer-links">
              <h3>Ajuda</h3>
              <a href="#perguntas">Perguntas frequentes</a>
              <a href="#top">Politica de entrega</a>
              <a href="#top">Politica de privacidade</a>
              <a href="#top">Termos de uso</a>
            </div>

            <form className="gl-newsletter">
              <h3>Receba novidades e dicas</h3>
              <p>Conteúdos exclusivos para uma vida mais saudável.</p>
              <label className="gl-sr-only" htmlFor="newsletter-email">
                Seu melhor e-mail
              </label>
              <div className="gl-newsletter-field">
                <input
                  id="newsletter-email"
                  type="email"
                  placeholder="Seu melhor e-mail"
                />
                <Button className="gl-btn gl-btn-icon gl-btn-primary" size="icon" aria-label="Enviar e-mail">
                  <ArrowRight data-icon="inline-end" />
                </Button>
              </div>
            </form>
          </div>

          <div className="gl-footer-bottom">
            <p>© 2026 Gema Life — Todos os direitos reservados.</p>
            <p>Cacoal-RO e região.</p>
            <span>
              <LockKeyhole aria-hidden="true" />
              SSL 256 bits
            </span>
          </div>
        </div>
      </footer>
    </main>
  );
}
