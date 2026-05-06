import { Link, useRoute } from "wouter";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Calendar, User, Share2 } from "lucide-react";

export default function NewsDetail() {
  const [match, params] = useRoute("/news/:slug");

  if (!match) return null;

  const slug = params?.slug;

  // Sample article data (in real app, fetch from API)
  const articles: Record<string, any> = {
    "cosba-remporte-championnat": {
      title: "COSBA remporte le championnat académique régional",
      category: "Réussite",
      publishedAt: new Date("2026-05-01"),
      author: "Dr. Amara Nkomo",
      imagePath: "https://d2xsxph8kpxj0f.cloudfront.net/310519663522402722/QFY2JnhSgY9eFwZqNjAHN4/cosba_students_learning-9a9HffW5F6FyzRW4LUeCh3.webp",
      content: `
        <h2>Une victoire méritée</h2>
        <p>Le Complexe Scolaire Bilingue Arthur a remporté le championnat académique régional 2026, confirmant son statut d'établissement d'excellence. Nos élèves se sont distingués dans toutes les catégories, remportant plusieurs prix individuels et collectifs.</p>
        
        <h3>Résultats exceptionnels</h3>
        <p>Les élèves de COSBA ont obtenu les meilleures notes en mathématiques, sciences et littérature. Cette victoire est le fruit du travail acharné de nos enseignants et de la détermination de nos élèves.</p>
        
        <h3>Félicitations</h3>
        <p>Nous félicitons chaleureusement tous les participants et les encourageons à poursuivre sur cette lancée. Cette victoire montre que notre approche pédagogique bilingue produit des résultats exceptionnels.</p>
      `,
    },
    "visite-musee-douala": {
      title: "Visite pédagogique au musée de Douala",
      category: "Événement",
      publishedAt: new Date("2026-04-28"),
      author: "Prof. Jean-Paul Kamga",
      imagePath: "https://d2xsxph8kpxj0f.cloudfront.net/310519663522402722/QFY2JnhSgY9eFwZqNjAHN4/cosba_classroom_modern-iLc3c2vcfzSNLHcZTiEY9u.webp",
      content: `
        <h2>Une expérience enrichissante</h2>
        <p>Les élèves du secondaire ont participé à une visite pédagogique au musée de Douala, une expérience enrichissante qui a permis de découvrir l'histoire et la culture locale.</p>
        
        <h3>Apprentissage pratique</h3>
        <p>Cette visite s'inscrit dans notre approche pédagogique qui privilégie l'apprentissage pratique et l'immersion culturelle. Les élèves ont pu explorer les collections du musée et en apprendre davantage sur le patrimoine camerounais.</p>
        
        <h3>Réactions des élèves</h3>
        <p>Les élèves ont exprimé leur enthousiasme face à cette expérience. Plusieurs ont déclaré que cette visite leur a permis de mieux comprendre l'histoire de leur pays et d'apprécier le patrimoine culturel local.</p>
      `,
    },
    "resultats-bac-2026": {
      title: "Résultats exceptionnels au baccalauréat 2026",
      category: "Résultats",
      publishedAt: new Date("2026-04-20"),
      author: "Mme Sylvie Talla",
      imagePath: "https://d2xsxph8kpxj0f.cloudfront.net/310519663522402722/QFY2JnhSgY9eFwZqNjAHN4/cosba_teacher_engaged-WuTUvKySsD7Ss5rcm76Ysv.webp",
      content: `
        <h2>Un taux de réussite de 96%</h2>
        <p>COSBA enregistre un taux de réussite de 96% au baccalauréat 2026, confirmant son excellence académique. Cette performance place notre établissement parmi les meilleurs du Cameroun.</p>
        
        <h3>Détails des résultats</h3>
        <p>Nos élèves ont obtenu d'excellents résultats dans toutes les séries (A, C et D). Plusieurs élèves ont obtenu des notes exceptionnelles et ont été admis dans les meilleures universités du pays et de l'étranger.</p>
        
        <h3>Remerciements</h3>
        <p>Nous remercions nos enseignants, nos élèves et leurs parents pour leur engagement et leur soutien. Cette réussite collective montre que notre approche bilingue produit des résultats tangibles et durables.</p>
      `,
    },
  };

  const article = articles[slug] || null;

  if (!article) {
    return (
      <div className="min-h-screen bg-white">
        <div className="container py-12 text-center">
          <h1 className="text-3xl font-bold text-emerald mb-4">Article non trouvé</h1>
          <Link href="/news">
            <a className="inline-flex items-center gap-2 cosba-emerald text-white px-6 py-3 rounded-lg font-semibold hover:bg-emerald-light transition-smooth">
              <ArrowLeft size={20} />
              Retour aux actualités
            </a>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-light-gray border-b border-gray-200 py-6">
        <div className="container">
          <Link href="/news">
            <a className="flex items-center gap-2 text-emerald hover:text-emerald-light transition-smooth mb-4 cursor-pointer">
              <ArrowLeft size={20} />
              Retour aux actualités
            </a>
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold text-emerald">{article.title}</h1>
        </div>
      </div>

      {/* Article */}
      <article className="py-12 md:py-16">
        <div className="container max-w-3xl">
          {/* Meta Information */}
          <div className="flex flex-wrap items-center gap-6 mb-8 text-gray-600">
            <span className="inline-block bg-gold text-dark-text px-4 py-2 rounded-full text-sm font-semibold">
              {article.category}
            </span>
            <span className="flex items-center gap-2">
              <Calendar size={18} />
              {new Date(article.publishedAt).toLocaleDateString('fr-FR', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </span>
            <span className="flex items-center gap-2">
              <User size={18} />
              {article.author}
            </span>
          </div>

          {/* Featured Image */}
          {article.imagePath && (
            <img
              src={article.imagePath}
              alt={article.title}
              className="w-full h-96 object-cover rounded-lg shadow-lg mb-12"
            />
          )}

          {/* Content */}
          <div className="prose prose-lg max-w-none mb-12">
            <div
              dangerouslySetInnerHTML={{ __html: article.content }}
              className="space-y-6 text-gray-700"
            />
          </div>

          {/* Share Section */}
          <Card className="p-6 border-t-4 border-gold">
            <h3 className="font-bold text-emerald mb-4 flex items-center gap-2">
              <Share2 size={20} />
              Partager cet article
            </h3>
            <div className="flex gap-4">
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${window.location.href}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-smooth"
                aria-label="Partager sur Facebook"
              >
                Facebook
              </a>
              <a
                href={`https://twitter.com/intent/tweet?url=${window.location.href}&text=${article.title}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-blue-400 text-white rounded-lg hover:bg-blue-500 transition-smooth"
                aria-label="Partager sur Twitter"
              >
                Twitter
              </a>
              <a
                href={`https://wa.me/?text=${article.title} ${window.location.href}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-smooth"
                aria-label="Partager sur WhatsApp"
              >
                WhatsApp
              </a>
            </div>
          </Card>

          {/* Related Articles */}
          <div className="mt-16 pt-12 border-t border-gray-200">
            <h3 className="text-2xl font-bold text-emerald mb-8">Articles Connexes</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {Object.entries(articles)
                .filter(([s]) => s !== slug)
                .slice(0, 2)
                .map(([s, a]) => (
                  <Link key={s} href={`/news/${s}`}>
                    <a className="block group" aria-label={`Lire l'article: ${a.title}`}>
                      <Card className="overflow-hidden hover:shadow-lg transition-smooth">
                        <img
                          src={a.imagePath}
                          alt={a.title}
                          className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="p-4">
                          <h4 className="font-bold text-emerald group-hover:text-gold transition-smooth">
                            {a.title}
                          </h4>
                          <p className="text-sm text-gray-600 mt-2">
                            {new Date(a.publishedAt).toLocaleDateString('fr-FR')}
                          </p>
                        </div>
                      </Card>
                    </a>
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
