import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { LogOut, FileText, Bell } from "lucide-react";

export default function Family() {
  const { user, isAuthenticated, logout, loading } = useAuth();
  const [, setLocation] = useLocation();
  const { data: circulars } = trpc.family.circulars.useQuery({ limit: 20, offset: 0 });
  const { data: reports } = trpc.family.schoolReports.useQuery();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-light-gray flex items-center justify-center">
        <Card className="p-8 max-w-md w-full">
          <h1 className="text-3xl font-bold text-emerald mb-6 text-center">Espace Famille</h1>
          <p className="text-gray-700 mb-8 text-center">
            Vous devez être connecté pour accéder à l'espace famille.
          </p>
          <Link href="/">
            <a className="block w-full text-center cosba-emerald text-white px-6 py-3 rounded-lg font-semibold hover:bg-emerald-light transition-smooth">
              Retour à l'accueil
            </a>
          </Link>
        </Card>
      </div>
    );
  }

  const handleLogout = async () => {
    await logout();
    setLocation("/");
  };

  return (
    <div className="min-h-screen bg-light-gray">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-40">
        <div className="container py-4 flex items-center justify-between">
          <Link href="/">
            <a className="flex items-center gap-2 cursor-pointer">
              <div className="w-10 h-10 cosba-emerald rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">C</span>
              </div>
              <div>
                <div className="font-bold text-emerald text-lg">COSBA</div>
                <div className="text-xs text-gray-600">Espace Famille</div>
              </div>
            </a>
          </Link>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="font-semibold text-gray-800">{user?.name || "Parent"}</p>
              <p className="text-sm text-gray-600">{user?.email}</p>
            </div>
            <Button
              onClick={handleLogout}
              variant="outline"
              size="sm"
              className="flex items-center gap-2"
            >
              <LogOut size={16} />
              Déconnexion
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container py-12">
        <h1 className="text-4xl font-bold text-emerald mb-12">Bienvenue dans l'Espace Famille</h1>

        <Tabs defaultValue="bulletins" className="w-full">
          <TabsList className="grid w-full md:grid-cols-3 mb-12">
            <TabsTrigger value="bulletins">Bulletins Scolaires</TabsTrigger>
            <TabsTrigger value="circulars">Circulaires</TabsTrigger>
            <TabsTrigger value="calendar">Calendrier</TabsTrigger>
          </TabsList>

          {/* School Reports */}
          <TabsContent value="bulletins" className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-emerald mb-8">Bulletins Scolaires</h2>
              {reports && reports.length > 0 ? (
                <div className="grid md:grid-cols-2 gap-6">
                  {reports.map((report: any, i: number) => (
                    <Card key={i} className="p-6 hover:shadow-lg transition-smooth">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-bold text-emerald">{report.studentName}</h3>
                          <p className="text-gray-600">{report.level} - {report.academicYear}</p>
                        </div>
                        <FileText className="w-8 h-8 text-gold" />
                      </div>
                      <div className="space-y-2 mb-6 text-sm text-gray-700">
                        <p><strong>Trimestre:</strong> {report.term}</p>
                        <p><strong>Cycle:</strong> {report.cycle}</p>
                      </div>
                      <a
                        href={report.reportPath}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 cosba-emerald text-white px-4 py-2 rounded-lg font-semibold hover:bg-emerald-light transition-smooth"
                      >
                        Télécharger le Bulletin
                      </a>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card className="p-8 text-center">
                  <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-600">Aucun bulletin disponible pour le moment.</p>
                </Card>
              )}
            </div>
          </TabsContent>

          {/* Circulars */}
          <TabsContent value="circulars" className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-emerald mb-8">Circulaires et Communications</h2>
              {circulars && circulars.length > 0 ? (
                <div className="space-y-6">
                  {circulars.map((circular: any, i: number) => (
                    <Card key={i} className="p-6 border-l-4 border-gold hover:shadow-lg transition-smooth">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-bold text-emerald">{circular.title}</h3>
                          <p className="text-sm text-gray-600">
                            {new Date(circular.issuedAt).toLocaleDateString('fr-FR')}
                          </p>
                        </div>
                        <Bell className="w-6 h-6 text-gold flex-shrink-0" />
                      </div>
                      <p className="text-gray-700 mb-4">{circular.content}</p>
                      {circular.documentPath && (
                        <a
                          href={circular.documentPath}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-emerald font-semibold hover:text-gold transition-smooth"
                        >
                          Télécharger le document →
                        </a>
                      )}
                    </Card>
                  ))}
                </div>
              ) : (
                <Card className="p-8 text-center">
                  <Bell className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-600">Aucune circulaire pour le moment.</p>
                </Card>
              )}
            </div>
          </TabsContent>

          {/* Calendar */}
          <TabsContent value="calendar" className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-emerald mb-8">Calendrier Scolaire 2025-2026</h2>
              <div className="space-y-4">
                {[
                  { event: "Rentrée scolaire", date: "1er septembre 2025" },
                  { event: "Vacances de Noël", date: "20 décembre 2025 - 5 janvier 2026" },
                  { event: "Vacances de Pâques", date: "10 - 24 avril 2026" },
                  { event: "Fin d'année scolaire", date: "30 juin 2026" },
                ].map((item, i) => (
                  <Card key={i} className="p-6 border-l-4 border-gold">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-emerald">{item.event}</h3>
                      <span className="text-gray-600 text-sm">{item.date}</span>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
