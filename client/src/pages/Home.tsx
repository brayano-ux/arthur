import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import { Link } from "wouter";
import { Star, Users, Trophy, BookOpen, ArrowRight, MapPin, Phone, Mail } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBook, faGraduationCap, faPalette } from "@fortawesome/free-solid-svg-icons";

export default function Home() {
  const { user, isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="relative text-white py-20 md:py-32 bg-cover bg-center bg-no-repeat" 
               style={{backgroundImage: 'url(https://images.unsplash.com/photo-1581078426770-6d336e5de7bf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80)'}}>
        <div className="absolute inset-0 bg-emerald-900 bg-opacity-70"></div>
        <div className="container relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-up">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                Une Excellence Académique au Cœur de Douala
              </h1>
              <p className="text-lg md:text-xl text-emerald-light mb-8 leading-relaxed">
                Le Complexe Scolaire Bilingue Arthur offre une formation d'excellence bilingue (français/anglais) favorisant la concentration et la rigueur scientifique, malgré la poussée d'urbanisation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/admissions">
                  <a className="inline-flex items-center justify-center gap-2 bg-gold text-dark-text px-6 py-3 rounded-lg font-semibold hover:bg-gold-light transition-smooth">
                    Pré-inscription <ArrowRight size={20} />
                  </a>
                </Link>
                <Link href="/about">
                  <a className="inline-flex items-center justify-center gap-2 border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-emerald transition-smooth">
                    En savoir plus
                  </a>
                </Link>
              </div>
            </div>
            <div className="animate-slide-in-right">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663522402722/QFY2JnhSgY9eFwZqNjAHN4/cosba_hero_school-YkQ5vMfBevWzLidWWaRoPg.webp"
                alt="Campus COSBA"
                className="rounded-lg shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Statistics */}
      <section className="py-16 md:py-24 bg-light-gray">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-emerald">
            Nos Chiffres de Réussite
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: Trophy, label: "Taux de réussite", value: "94%", desc: "aux examens officiels" },
              { icon: Users, label: "Élèves", value: "800+", desc: "dans nos cycles" },
              { icon: BookOpen, label: "Années", value: "15+", desc: "d'excellence" },
              { icon: Star, label: "Satisfaction", value: "98%", desc: "des parents" },
            ].map((stat, i) => (
              <Card key={i} className="p-8 text-center hover:shadow-lg transition-smooth">
                <stat.icon className="w-12 h-12 text-gold mx-auto mb-4" />
                <div className="text-3xl font-bold text-emerald mb-2">{stat.value}</div>
                <div className="font-semibold text-gray-800 mb-1">{stat.label}</div>
                <div className="text-sm text-gray-600">{stat.desc}</div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Cycles Offered */}
      <section className="py-16 md:py-24">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-emerald">
            Nos Cycles d'Enseignement
          </h2>
          <p className="text-center text-gray-600 mb-16 max-w-2xl mx-auto">
            De la maternelle au secondaire, nous offrons un programme bilingue complet et structuré
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Maternelle",
                desc: "Éveil et développement des enfants de 3 à 5 ans",
                icon: faPalette,
              },
              {
                title: "Primaire",
                desc: "Fondations solides en français et anglais, sciences et mathématiques",
                icon: faBook,
              },
              {
                title: "Secondaire",
                desc: "Séries A, C, D avec bilinguisme intégral et préparation aux examens",
                icon: faGraduationCap,
              },
            ].map((cycle, i) => (
              <Card key={i} className="p-8 border-2 border-gray-200 hover:border-emerald hover:shadow-lg transition-smooth">
                <div className="text-5xl mb-4 text-emerald">
                  <FontAwesomeIcon icon={cycle.icon} />
                </div>
                <h3 className="text-2xl font-bold text-emerald mb-3">{cycle.title}</h3>
                <p className="text-gray-600 mb-6">{cycle.desc}</p>
                <Link href="/programs">
                  <a className="text-emerald font-semibold hover:text-gold transition-smooth flex items-center gap-2">
                    Découvrir <ArrowRight size={18} />
                  </a>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24 bg-light-gray">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-emerald">
            Témoignages des Parents
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Mme Kamga",
                text: "COSBA a transformé la scolarité de mon fils. L'encadrement est excellent et le bilinguisme est vraiment intégré.",
                role: "Parent d'élève",
              },
              {
                name: "M. Nkomo",
                text: "Les résultats aux examens parlent d'eux-mêmes. Nous recommandons vivement COSBA à tous les parents.",
                role: "Parent d'élève",
              },
              {
                name: "Mme Talla",
                text: "L'environnement calme et concentré permet aux enfants de vraiment se développer. Merci à toute l'équipe!",
                role: "Parent d'élève",
              },
            ].map((testimonial, i) => (
              <Card key={i} className="p-8 border-l-4 border-gold">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={18} className="fill-gold text-gold" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>
                <div>
                  <div className="font-bold text-emerald">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.role}</div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 cosba-emerald">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
            Prêt à Rejoindre COSBA?
          </h2>
          <p className="text-xl text-emerald-light mb-8 max-w-2xl mx-auto">
            Inscrivez votre enfant dès maintenant et bénéficiez d'une formation d'excellence bilingue
          </p>
          <Link href="/admissions">
            <a className="inline-flex items-center justify-center gap-2 bg-gold text-dark-text px-8 py-4 rounded-lg font-bold text-lg hover:bg-gold-light transition-smooth">
              Commencer la Pré-inscription <ArrowRight size={24} />
            </a>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark-text text-white py-12">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 cosba-gold rounded-lg flex items-center justify-center">
                  <span className="text-dark-text font-bold">C</span>
                </div>
                <div>
                  <div className="font-bold text-gold">COSBA</div>
                  <div className="text-xs text-gray-400">Arthur Bilingual</div>
                </div>
              </div>
              <p className="text-gray-400 text-sm">Excellence académique au cœur de Douala</p>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-gold">Navigation</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/about"><a className="hover:text-gold transition-smooth">Notre École</a></Link></li>
                <li><Link href="/programs"><a className="hover:text-gold transition-smooth">Offre Pédagogique</a></Link></li>
                <li><Link href="/admissions"><a className="hover:text-gold transition-smooth">Admissions</a></Link></li>
                <li><Link href="/news"><a className="hover:text-gold transition-smooth">Actualités</a></Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-gold">Contact</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li className="flex items-start gap-2">
                  <MapPin size={16} className="mt-1 flex-shrink-0 text-gold" />
                  <span>Nyalla Kambo, Douala 3ème, Cameroun</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone size={16} className="text-gold" />
                  <span>+237 675 10 14 54</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail size={16} className="text-gold" />
                  <span>welcome@cosba.co</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-gold">Horaires</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Lundi - Vendredi: 7h00 - 17h00</li>
                <li>Samedi: 8h00 - 12h00</li>
                <li>Dimanche: Fermé</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2026 COSBA - Arthur Bilingual High School. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
