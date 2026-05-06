import { Link } from "wouter";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Award, Heart, Lightbulb } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header with back button */}
      <div className="bg-light-gray border-b border-gray-200 py-6">
        <div className="container">
          <Link href="/">
            <a className="flex items-center gap-2 text-emerald hover:text-emerald-light transition-smooth mb-4 cursor-pointer">
              <ArrowLeft size={20} />
              Retour à l'accueil
            </a>
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold text-emerald">Notre École</h1>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-emerald mb-6">
                Une Histoire d'Excellence
              </h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Fondé il y a plus de 15 ans, le Complexe Scolaire Bilingue Arthur s'est établi comme un leader incontournable de l'éducation bilingue à Douala. Notre vision est de créer un environnement d'apprentissage exceptionnel où chaque enfant peut s'épanouir académiquement et personnellement.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Situé à Nyalla Kambo, à proximité de la route N3, notre campus offre un cadre calme et concentré, propice à la rigueur scientifique et à l'excellence académique, malgré la poussée d'urbanisation.
              </p>
            </div>
            <div>
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663522402722/QFY2JnhSgY9eFwZqNjAHN4/cosba_classroom_modern-iLc3c2vcfzSNLHcZTiEY9u.webp"
                alt="Salle de classe COSBA"
                className="rounded-lg shadow-lg w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-16 md:py-24 bg-light-gray">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-emerald">
            Notre Philosophie
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 border-t-4 border-gold hover:shadow-lg transition-smooth">
              <Lightbulb className="w-12 h-12 text-gold mb-4" />
              <h3 className="text-2xl font-bold text-emerald mb-4">Notre Mission</h3>
              <p className="text-gray-700 leading-relaxed">
                Offrir une formation d'excellence favorisant la concentration et la rigueur scientifique, en développant des citoyens bilingues compétents, responsables et ouverts au monde.
              </p>
            </Card>
            <Card className="p-8 border-t-4 border-gold hover:shadow-lg transition-smooth">
              <Heart className="w-12 h-12 text-gold mb-4" />
              <h3 className="text-2xl font-bold text-emerald mb-4">Nos Valeurs</h3>
              <ul className="space-y-2 text-gray-700">
                <li>✓ Respect et intégrité</li>
                <li>✓ Excellence académique</li>
                <li>✓ Responsabilité citoyenne</li>
                <li>✓ Persévérance et discipline</li>
                <li>✓ Solidarité et inclusion</li>
              </ul>
            </Card>
            <Card className="p-8 border-t-4 border-gold hover:shadow-lg transition-smooth">
              <Award className="w-12 h-12 text-gold mb-4" />
              <h3 className="text-2xl font-bold text-emerald mb-4">Notre Vision</h3>
              <p className="text-gray-700 leading-relaxed">
                Être reconnu comme l'établissement scolaire de référence en éducation bilingue au Cameroun, formant des leaders de demain.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-16 md:py-24">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-emerald">
            Notre Équipe de Direction
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Dr. Amara Nkomo",
                title: "Directrice Générale",
                bio: "Docteur en Éducation, 20 ans d'expérience en gestion scolaire",
              },
              {
                name: "Prof. Jean-Paul Kamga",
                title: "Directeur Pédagogique",
                bio: "Spécialiste en pédagogie bilingue, formateur d'enseignants",
              },
              {
                name: "Mme Sylvie Talla",
                title: "Directrice Administrative",
                bio: "Gestion administrative et financière, 15 ans d'expérience",
              },
            ].map((member, i) => (
              <Card key={i} className="p-8 text-center hover:shadow-lg transition-smooth">
                <div className="w-24 h-24 bg-gradient-to-br from-emerald to-gold rounded-full mx-auto mb-6 flex items-center justify-center">
                  <div className="text-4xl text-white font-bold">{member.name.charAt(0)}</div>
                </div>
                <h3 className="text-xl font-bold text-emerald mb-2">{member.name}</h3>
                <p className="text-gold font-semibold mb-3">{member.title}</p>
                <p className="text-gray-600">{member.bio}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Accreditation */}
      <section className="py-16 md:py-24 bg-emerald text-white">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Accréditation et Reconnaissance
              </h2>
              <ul className="space-y-4 text-lg">
                <li className="flex items-start gap-3">
                  <span className="text-gold font-bold text-2xl">✓</span>
                  <span>Autorisé par le MINESEC (Ministère de l'Éducation Nationale)</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gold font-bold text-2xl">✓</span>
                  <span>Conforme aux programmes français et anglais officiels</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gold font-bold text-2xl">✓</span>
                  <span>Résultats excellents aux examens CEP, BEPC, Probatoire et Baccalauréat</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gold font-bold text-2xl">✓</span>
                  <span>Préparation aux examens GCE O Level et A Level</span>
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-lg p-8">
              <div className="text-center">
                <div className="text-6xl font-bold text-gold mb-4">94%</div>
                <p className="text-2xl font-bold text-emerald mb-4">Taux de Réussite</p>
                <p className="text-gray-700">Aux examens officiels (moyenne des 3 dernières années)</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Infrastructure */}
      <section className="py-16 md:py-24">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-emerald">
            Nos Infrastructures
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { title: "Salles de Classe Modernes", desc: "Équipées de tableaux interactifs et de matériel pédagogique de qualité" },
              { title: "Laboratoires Scientifiques", desc: "Laboratoires de physique, chimie et biologie bien équipés" },
              { title: "Bibliothèque Multimédia", desc: "Riche collection de livres français et anglais, accès à des ressources numériques" },
              { title: "Salle Informatique", desc: "Ordinateurs modernes pour l'enseignement de l'informatique" },
              { title: "Terrain de Sport", desc: "Installations sportives pour l'éducation physique et les activités parascolaires" },
              { title: "Cantine Scolaire", desc: "Repas nutritifs et équilibrés, respectant les normes d'hygiène" },
            ].map((infra, i) => (
              <Card key={i} className="p-6 border-l-4 border-gold hover:shadow-lg transition-smooth">
                <h3 className="text-xl font-bold text-emerald mb-2">{infra.title}</h3>
                <p className="text-gray-700">{infra.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 md:py-24">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-emerald">
            Galerie Photos
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663522402722/QFY2JnhSgY9eFwZqNjAHN4/cosba_hero_school-YkQ5vMfBevWzLidWWaRoPg.webp",
                title: "Campus COSBA",
              },
              {
                src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663522402722/QFY2JnhSgY9eFwZqNjAHN4/cosba_classroom_modern-iLc3c2vcfzSNLHcZTiEY9u.webp",
                title: "Salle de Classe",
              },
              {
                src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663522402722/QFY2JnhSgY9eFwZqNjAHN4/cosba_students_learning-9a9HffW5F6FyzRW4LUeCh3.webp",
                title: "Apprentissage Actif",
              },
            ].map((photo, i) => (
              <div key={i} className="group overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow">
                <img
                  src={photo.src}
                  alt={photo.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center">
                  <p className="text-white font-bold text-lg opacity-0 group-hover:opacity-100 transition-opacity">
                    {photo.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-light-gray">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-emerald">
            Découvrez Notre Offre Pédagogique
          </h2>
          <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
            Explorez nos programmes détaillés pour chaque cycle et découvrez comment nous préparons vos enfants à réussir.
          </p>
          <Link href="/programs">
            <a className="inline-flex items-center justify-center gap-2 cosba-emerald text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-emerald-light transition-smooth">
              Voir Nos Programmes
            </a>
          </Link>
        </div>
      </section>
    </div>
  );
}
