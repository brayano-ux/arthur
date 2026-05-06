import { useState } from "react";
import { Link } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CheckCircle, AlertCircle } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

export default function Admissions() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<{
    studentFirstName: string;
    studentLastName: string;
    dateOfBirth: string;
    parentFirstName: string;
    parentLastName: string;
    parentEmail: string;
    parentPhone: string;
    cycle: "maternelle" | "primaire" | "secondaire";
    currentLevel: string;
  }>({
    studentFirstName: "",
    studentLastName: "",
    dateOfBirth: "",
    parentFirstName: "",
    parentLastName: "",
    parentEmail: "",
    parentPhone: "",
    cycle: "maternelle",
    currentLevel: "",
  });

  const preRegistrationMutation = trpc.preRegistration.submit.useMutation();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      await preRegistrationMutation.mutateAsync(formData);
      toast.success("Pré-inscription soumise avec succès! Nous vous contacterons bientôt.");
      setFormData({
        studentFirstName: "",
        studentLastName: "",
        dateOfBirth: "",
        parentFirstName: "",
        parentLastName: "",
        parentEmail: "",
        parentPhone: "",
        cycle: "maternelle",
        currentLevel: "",
      });
      setStep(3);
    } catch (error) {
      toast.error("Erreur lors de la soumission. Veuillez réessayer.");
    }
  };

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
          <h1 className="text-4xl md:text-5xl font-bold text-emerald">Admissions</h1>
        </div>
      </div>

      {/* Info Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <Card className="p-8 border-l-4 border-gold">
              <h3 className="text-xl font-bold text-emerald mb-4">Calendrier d'Inscription</h3>
              <ul className="space-y-2 text-gray-700">
                <li><strong>Pré-inscriptions:</strong> Toute l'année</li>
                <li><strong>Entretiens:</strong> Selon disponibilité</li>
                <li><strong>Confirmation:</strong> Avant le 31 juillet</li>
                <li><strong>Rentrée:</strong> 1er septembre</li>
              </ul>
            </Card>
            <Card className="p-8 border-l-4 border-gold">
              <h3 className="text-xl font-bold text-emerald mb-4">Documents Requis</h3>
              <ul className="space-y-2 text-gray-700">
                <li>✓ Acte de naissance</li>
                <li>✓ Bulletins scolaires</li>
                <li>✓ Photo d'identité</li>
                <li>✓ Certificat de vaccination</li>
              </ul>
            </Card>
            <Card className="p-8 border-l-4 border-gold">
              <h3 className="text-xl font-bold text-emerald mb-4">Grille Tarifaire</h3>
              <ul className="space-y-2 text-gray-700">
                <li><strong>Maternelle:</strong> 1.200.000 FCFA/an</li>
                <li><strong>Primaire:</strong> 1.500.000 FCFA/an</li>
                <li><strong>Secondaire:</strong> 1.800.000 FCFA/an</li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Pre-registration Form */}
      <section className="py-16 md:py-24 bg-light-gray">
        <div className="container max-w-2xl">
          <h2 className="text-3xl font-bold text-emerald mb-12 text-center">
            Formulaire de Pré-inscription
          </h2>

          {/* Step Indicator */}
          <div className="flex gap-4 mb-12">
            {[1, 2].map(s => (
              <div key={s} className="flex-1">
                <div className={`h-2 rounded-full transition-smooth ${
                  s <= step ? 'bg-emerald' : 'bg-gray-300'
                }`}></div>
                <p className="text-sm mt-2 text-center text-gray-600">
                  {s === 1 ? 'Enfant' : 'Parent'}
                </p>
              </div>
            ))}
          </div>

          {step === 1 && (
            <Card className="p-8">
              <h3 className="text-2xl font-bold text-emerald mb-6">Informations de l'Enfant</h3>
              <form onSubmit={(e) => { e.preventDefault(); setStep(2); }} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Prénom *
                    </label>
                    <input
                      type="text"
                      name="studentFirstName"
                      value={formData.studentFirstName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald focus:border-transparent"
                      placeholder="Prénom de l'enfant"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Nom *
                    </label>
                    <input
                      type="text"
                      name="studentLastName"
                      value={formData.studentLastName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald focus:border-transparent"
                      placeholder="Nom de l'enfant"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Date de Naissance *
                  </label>
                  <input
                    type="date"
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald focus:border-transparent"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Cycle Souhaité *
                    </label>
                    <select
                      name="cycle"
                      value={formData.cycle}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald focus:border-transparent"
                    >
                      <option value="maternelle">Maternelle</option>
                      <option value="primaire">Primaire</option>
                      <option value="secondaire">Secondaire</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Niveau Actuel
                    </label>
                    <input
                      type="text"
                      name="currentLevel"
                      value={formData.currentLevel}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald focus:border-transparent"
                      placeholder="Ex: CM2, 6ème"
                    />
                  </div>
                </div>

                <div className="flex gap-4 pt-6">
                  <Button
                    type="submit"
                    className="flex-1 cosba-emerald text-white hover:bg-emerald-light"
                  >
                    Continuer
                  </Button>
                </div>
              </form>
            </Card>
          )}

          {step === 2 && (
            <Card className="p-8">
              <h3 className="text-2xl font-bold text-emerald mb-6">Informations du Parent/Tuteur</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Prénom *
                    </label>
                    <input
                      type="text"
                      name="parentFirstName"
                      value={formData.parentFirstName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald focus:border-transparent"
                      placeholder="Votre prénom"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Nom *
                    </label>
                    <input
                      type="text"
                      name="parentLastName"
                      value={formData.parentLastName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald focus:border-transparent"
                      placeholder="Votre nom"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="parentEmail"
                    value={formData.parentEmail}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald focus:border-transparent"
                    placeholder="votre.email@exemple.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Téléphone *
                  </label>
                  <input
                    type="tel"
                    name="parentPhone"
                    value={formData.parentPhone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald focus:border-transparent"
                    placeholder="+237 6XX XXX XXX"
                  />
                </div>

                <div className="flex gap-4 pt-6">
                  <Button
                    type="button"
                    onClick={() => setStep(1)}
                    variant="outline"
                    className="flex-1"
                  >
                    Retour
                  </Button>
                  <Button
                    type="submit"
                    disabled={preRegistrationMutation.isPending}
                    className="flex-1 cosba-emerald text-white hover:bg-emerald-light"
                  >
                    {preRegistrationMutation.isPending ? "Envoi..." : "Soumettre"}
                  </Button>
                </div>
              </form>
            </Card>
          )}

          {step === 3 && (
            <Card className="p-8 text-center">
              <CheckCircle className="w-16 h-16 text-emerald mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-emerald mb-4">Pré-inscription Confirmée!</h3>
              <p className="text-gray-700 mb-8">
                Merci pour votre pré-inscription. Nous avons reçu vos informations et nous vous contacterons très bientôt pour confirmer l'inscription et planifier un entretien.
              </p>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8 text-left">
                <p className="text-sm text-gray-700">
                  <strong>Prochaines étapes:</strong>
                </p>
                <ul className="text-sm text-gray-700 mt-2 space-y-1">
                  <li>1. Vous recevrez un email de confirmation</li>
                  <li>2. Nous vous contacterons pour planifier un entretien</li>
                  <li>3. Visite du campus (optionnel)</li>
                  <li>4. Confirmation de l'inscription</li>
                </ul>
              </div>
              <Link href="/">
                <a className="inline-flex items-center justify-center gap-2 cosba-emerald text-white px-8 py-3 rounded-lg font-semibold hover:bg-emerald-light transition-smooth">
                  Retour à l'accueil
                </a>
              </Link>
            </Card>
          )}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24">
        <div className="container max-w-2xl">
          <h2 className="text-3xl font-bold text-emerald mb-12 text-center">
            Questions Fréquemment Posées
          </h2>
          <div className="space-y-6">
            {[
              {
                q: "Quand puis-je commencer la pré-inscription?",
                a: "Les pré-inscriptions sont ouvertes toute l'année. Nous vous recommandons de vous inscrire avant juillet pour la rentrée de septembre."
              },
              {
                q: "Quel est le processus d'admission?",
                a: "Après votre pré-inscription en ligne, nous vous contacterons pour planifier un entretien. Vous pourrez également visiter notre campus."
              },
              {
                q: "Proposez-vous des bourses?",
                a: "Oui, nous proposons des bourses basées sur le mérite académique et la situation financière. Contactez-nous pour plus de détails."
              },
              {
                q: "Quel est le ratio enseignant-élève?",
                a: "Nous maintenons un ratio faible pour assurer un suivi personnalisé. En moyenne, 1 enseignant pour 15-20 élèves."
              },
            ].map((faq, i) => (
              <Card key={i} className="p-6">
                <h4 className="font-bold text-emerald mb-2">{faq.q}</h4>
                <p className="text-gray-700">{faq.a}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
