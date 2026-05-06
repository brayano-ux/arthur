import { Link } from "wouter";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Calendar } from "lucide-react";
import { trpc } from "@/lib/trpc";

export default function News() {
  const { data: articles } = trpc.articles.list.useQuery({ limit: 20, offset: 0 });

  const sampleArticles = [
    {
      id: 1,
      title: "COSBA remporte le championnat académique régional",
      slug: "cosba-remporte-championnat",
      excerpt: "Nos élèves se sont distingués lors du championnat académique régional en remportant plusieurs prix.",
      imagePath: "https://d2xsxph8kpxj0f.cloudfront.net/310519663522402722/QFY2JnhSgY9eFwZqNjAHN4/cosba_students_learning-9a9HffW5F6FyzRW4LUeCh3.webp",
      category: "Réussite",
      publishedAt: new Date("2026-05-01"),
    },
    {
      id: 2,
      title: "Visite pédagogique au musée de Douala",
      slug: "visite-musee-douala",
      excerpt: "Les élèves du secondaire ont participé à une visite enrichissante au musée de Douala pour découvrir l'histoire locale.",
      imagePath: "https://d2xsxph8kpxj0f.cloudfront.net/310519663522402722/QFY2JnhSgY9eFwZqNjAHN4/cosba_classroom_modern-iLc3c2vcfzSNLHcZTiEY9u.webp",
      category: "Événement",
      publishedAt: new Date("2026-04-28"),
    },
    {
      id: 3,
      title: "Résultats exceptionnels au baccalauréat 2026",
      slug: "resultats-bac-2026",
      excerpt: "COSBA enregistre un taux de réussite de 96% au baccalauréat, confirmant son excellence académique.",
      imagePath: "https://d2xsxph8kpxj0f.cloudfront.net/310519663522402722/QFY2JnhSgY9eFwZqNjAHN4/cosba_teacher_engaged-WuTUvKySsD7Ss5rcm76Ysv.webp",
      category: "Résultats",
      publishedAt: new Date("2026-04-20"),
    },
  ];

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
          <h1 className="text-4xl md:text-5xl font-bold text-emerald">Actualités</h1>
        </div>
      </div>

      {/* News List */}
      <section className="py-16 md:py-24">
        <div className="container max-w-4xl">
          <div className="space-y-8">
            {(articles || sampleArticles).map((article: any, i: number) => (
              <Card key={i} className="overflow-hidden hover:shadow-lg transition-smooth">
                <div className="grid md:grid-cols-3 gap-0">
                  <div className="md:col-span-1 h-48 md:h-auto overflow-hidden bg-gray-200">
                    {article.imagePath && (
                      <img
                        src={article.imagePath}
                        alt={article.title}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    )}
                  </div>
                  <div className="md:col-span-2 p-8">
                    <div className="flex items-center gap-4 mb-3 text-sm text-gray-600">
                      {article.category && (
                        <span className="inline-block bg-gold text-dark-text px-3 py-1 rounded-full text-xs font-semibold">
                          {article.category}
                        </span>
                      )}
                      {article.publishedAt && (
                        <span className="flex items-center gap-1">
                          <Calendar size={16} />
                          {new Date(article.publishedAt).toLocaleDateString('fr-FR')}
                        </span>
                      )}
                    </div>
                    <h3 className="text-2xl font-bold text-emerald mb-3 hover:text-gold transition-smooth">
                      {article.title}
                    </h3>
                    <p className="text-gray-700 mb-4 line-clamp-2">
                      {article.excerpt}
                    </p>
                    <Link href={`/news/${article.slug}`}>
                      <a className="inline-flex items-center gap-2 text-emerald font-semibold hover:text-gold transition-smooth">
                        Lire la suite →
                      </a>
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Archive Section */}
      <section className="py-16 md:py-24 bg-light-gray">
        <div className="container max-w-4xl">
          <h2 className="text-3xl font-bold text-emerald mb-12">Archives</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { month: "Avril 2026", count: 5 },
              { month: "Mars 2026", count: 3 },
              { month: "Février 2026", count: 4 },
            ].map((archive, i) => (
              <Card key={i} className="p-6 text-center hover:shadow-lg transition-smooth cursor-pointer">
                <h3 className="text-xl font-bold text-emerald mb-2">{archive.month}</h3>
                <p className="text-gray-600">{archive.count} articles</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
