import { Link } from "wouter";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Globe, BookOpen, Zap } from "lucide-react";

export default function Programs() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-light-gray border-b border-gray-200 py-6">
        <div className="container">
          <Link href="/">
            <a className="flex items-center gap-2 text-emerald hover:text-emerald-light transition-smooth mb-4 cursor-pointer">
              <ArrowLeft size={20} />
              Retour à l'accueil
            </a>
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold text-emerald">Offre Pédagogique</h1>
        </div>
      </div>

      {/* Bilingualism Intro */}
      <section className="py-16 md:py-24 hero-gradient text-white">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <Globe className="w-16 h-16 mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Un Programme Bilingue Intégral</h2>
            <p className="text-lg md:text-xl text-emerald-light leading-relaxed">
              COSBA offre un programme bilingue complet où le français et l'anglais ne sont pas simplement des matières, mais les vecteurs principaux de l'enseignement. Nos élèves développent une véritable maîtrise des deux langues, ouvrant des portes vers une carrière internationale.
            </p>
          </div>
        </div>
      </section>

      {/* Cycles */}
      <section className="py-16 md:py-24">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-emerald">
            Nos Cycles d'Enseignement
          </h2>

          <Tabs defaultValue="maternelle" className="w-full">
            <TabsList className="grid w-full md:grid-cols-3 mb-12">
              <TabsTrigger value="maternelle">Maternelle</TabsTrigger>
              <TabsTrigger value="primaire">Primaire</TabsTrigger>
              <TabsTrigger value="secondaire">Secondaire</TabsTrigger>
            </TabsList>

            <TabsContent value="maternelle" className="space-y-8">
              <Card className="p-8 border-l-4 border-gold">
                <h3 className="text-2xl font-bold text-emerald mb-4">Cycle Maternelle (3-5 ans)</h3>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  Notre programme de maternelle favorise l'épanouissement global de l'enfant à travers des activités ludiques, créatives et pédagogiques. L'immersion bilingue commence dès le plus jeune âge.
                </p>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="font-bold text-emerald mb-4">Domaines d'Apprentissage</h4>
                    <ul className="space-y-2 text-gray-700">
                      <li>✓ Développement du langage (français/anglais)</li>
                      <li>✓ Motricité fine et globale</li>
                      <li>✓ Découverte du monde</li>
                      <li>✓ Créativité et expression artistique</li>
                      <li>✓ Socialisation et autonomie</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-emerald mb-4">Particularités COSBA</h4>
                    <ul className="space-y-2 text-gray-700">
                      <li>✓ Classes à effectifs réduits (max 20 élèves)</li>
                      <li>✓ Enseignants bilingues qualifiés</li>
                      <li>✓ Environnement calme et sécurisé</li>
                      <li>✓ Activités parascolaires variées</li>
                      <li>✓ Suivi individuel de chaque enfant</li>
                    </ul>
                  </div>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="primaire" className="space-y-8">
              <Card className="p-8 border-l-4 border-gold">
                <h3 className="text-2xl font-bold text-emerald mb-4">Cycle Primaire (6-11 ans)</h3>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  Le cycle primaire consolide les fondations académiques avec un accent particulier sur la maîtrise des deux langues, les mathématiques et les sciences. L'informatique est intégrée dès le primaire.
                </p>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="font-bold text-emerald mb-4">Matières Principales</h4>
                    <ul className="space-y-2 text-gray-700">
                      <li>✓ Français et Anglais (50% chacun)</li>
                      <li>✓ Mathématiques</li>
                      <li>✓ Sciences et Découverte du Monde</li>
                      <li>✓ Informatique et Technologie</li>
                      <li>✓ Éducation Physique et Sportive</li>
                      <li>✓ Arts Plastiques et Musique</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-emerald mb-4">Évaluations</h4>
                    <ul className="space-y-2 text-gray-700">
                      <li>✓ Contrôles continus réguliers</li>
                      <li>✓ Bulletins trimestriels détaillés</li>
                      <li>✓ Préparation au CEP (Certificat d'Études Primaires)</li>
                      <li>✓ Suivi individualisé des progrès</li>
                      <li>✓ Réunions parents-enseignants trimestrielles</li>
                    </ul>
                  </div>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="secondaire" className="space-y-8">
              <Card className="p-8 border-l-4 border-gold">
                <h3 className="text-2xl font-bold text-emerald mb-4">Cycle Secondaire (12-18 ans)</h3>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  Notre programme secondaire prépare les élèves aux examens officiels (BEPC, Probatoire, Baccalauréat) et aux examens internationaux (GCE O Level, A Level). Les séries A, C et D sont proposées.
                </p>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="font-bold text-emerald mb-4">Séries Proposées</h4>
                    <ul className="space-y-3 text-gray-700">
                      <li><strong>Série A :</strong> Littéraire (Français, Anglais, Histoire-Géo)</li>
                      <li><strong>Série C :</strong> Scientifique (Mathématiques, Physique, Chimie, SVT)</li>
                      <li><strong>Série D :</strong> Technique (Mathématiques, Physique, Technologie)</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-emerald mb-4">Examens Préparés</h4>
                    <ul className="space-y-2 text-gray-700">
                      <li>✓ CEP (Certificat d'Études Primaires)</li>
                      <li>✓ BEPC (Brevet d'Études du Premier Cycle)</li>
                      <li>✓ Probatoire et Baccalauréat</li>
                      <li>✓ GCE O Level et A Level</li>
                      <li>✓ TOEFL/IELTS (préparation)</li>
                    </ul>
                  </div>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Bilingual Approach */}
      <section className="py-16 md:py-24 bg-light-gray">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-emerald">
            Notre Approche Bilingue
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 hover:shadow-lg transition-smooth">
              <Zap className="w-12 h-12 text-gold mb-4" />
              <h3 className="text-xl font-bold text-emerald mb-4">Immersion Équilibrée</h3>
              <p className="text-gray-700">
                50% du programme en français, 50% en anglais. Les deux langues sont utilisées comme vecteurs d'enseignement, pas simplement comme matières.
              </p>
            </Card>
            <Card className="p-8 hover:shadow-lg transition-smooth">
              <Globe className="w-12 h-12 text-gold mb-4" />
              <h3 className="text-xl font-bold text-emerald mb-4">Enseignants Qualifiés</h3>
              <p className="text-gray-700">
                Nos enseignants sont des natifs ou des bilingues confirmés, garantissant une prononciation et une grammaire correctes dans les deux langues.
              </p>
            </Card>
            <Card className="p-8 hover:shadow-lg transition-smooth">
              <BookOpen className="w-12 h-12 text-gold mb-4" />
              <h3 className="text-xl font-bold text-emerald mb-4">Ressources Modernes</h3>
              <p className="text-gray-700">
                Manuels scolaires internationaux, ressources numériques, et matériel pédagogique de qualité pour un apprentissage optimal.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Extracurricular Activities */}
      <section className="py-16 md:py-24">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-emerald">
            Activités Parascolaires
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { title: "Sports", items: ["Football", "Volleyball", "Tennis de table", "Athlétisme"] },
              { title: "Arts et Culture", items: ["Musique", "Danse", "Théâtre", "Arts Plastiques"] },
              { title: "Clubs Académiques", items: ["Club Scientifique", "Club de Débat", "Club Informatique", "Club de Lecture"] },
              { title: "Sorties Pédagogiques", items: ["Visites de musées", "Excursions nature", "Visites industrielles", "Échanges culturels"] },
            ].map((category, i) => (
              <Card key={i} className="p-8 border-t-4 border-gold">
                <h3 className="text-xl font-bold text-emerald mb-4">{category.title}</h3>
                <ul className="space-y-2">
                  {category.items.map((item, j) => (
                    <li key={j} className="text-gray-700 flex items-center gap-2">
                      <span className="w-2 h-2 bg-gold rounded-full"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 cosba-emerald text-white">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Prêt à Inscrire Votre Enfant?
          </h2>
          <p className="text-xl text-emerald-light mb-8 max-w-2xl mx-auto">
            Découvrez nos procédures d'admission et commencez la pré-inscription dès aujourd'hui.
          </p>
          <Link href="/admissions">
            <a className="inline-flex items-center justify-center gap-2 bg-gold text-dark-text px-8 py-4 rounded-lg font-bold text-lg hover:bg-gold-light transition-smooth">
              Commencer la Pré-inscription
            </a>
          </Link>
        </div>
      </section>
    </div>
  );
}
