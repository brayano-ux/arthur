import { useState } from "react";
import { Link } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, MapPin, Phone, Mail, Clock } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const contactMutation = trpc.contact.submit.useMutation();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      await contactMutation.mutateAsync(formData);
      toast.success("Votre message a été envoyé avec succès!");
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      toast.error("Erreur lors de l'envoi. Veuillez réessayer.");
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
          <h1 className="text-4xl md:text-5xl font-bold text-emerald">Nous Contacter</h1>
        </div>
      </div>

      {/* Contact Info */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-16">
            <Card className="p-8 text-center hover:shadow-lg transition-smooth">
              <MapPin className="w-12 h-12 text-gold mx-auto mb-4" />
              <h3 className="font-bold text-emerald mb-2">Localisation</h3>
              <p className="text-gray-700 text-sm">
                Nyalla Kambo, Douala 3ème<br/>
                Près de la route N3 (Japoma/Yassa)
              </p>
            </Card>
            <Card className="p-8 text-center hover:shadow-lg transition-smooth">
              <Phone className="w-12 h-12 text-gold mx-auto mb-4" />
              <h3 className="font-bold text-emerald mb-2">Téléphone</h3>
              <p className="text-gray-700 text-sm">
                +237 675 10 14 54<br/>
                +237 696 02 20 07<br/>
                +237 677 28 28 44
              </p>
            </Card>
            <Card className="p-8 text-center hover:shadow-lg transition-smooth">
              <Mail className="w-12 h-12 text-gold mx-auto mb-4" />
              <h3 className="font-bold text-emerald mb-2">Email</h3>
              <p className="text-gray-700 text-sm">
                welcome@cosba.co<br/>
                <a href="mailto:welcome@cosba.co" className="text-emerald hover:text-gold transition-smooth">Envoyer un email</a>
              </p>
            </Card>
            <Card className="p-8 text-center hover:shadow-lg transition-smooth">
              <Clock className="w-12 h-12 text-gold mx-auto mb-4" />
              <h3 className="font-bold text-emerald mb-2">Horaires</h3>
              <p className="text-gray-700 text-sm">
                Lun-Ven: 7h00-17h00<br/>
                Sam: 8h00-12h00<br/>
                Dim: Fermé
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Form and Map */}
      <section className="py-16 md:py-24 bg-light-gray">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Form */}
            <div>
              <h2 className="text-3xl font-bold text-emerald mb-8">Envoyez-nous un Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Prénom *
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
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
                      name="lastName"
                      value={formData.lastName}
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
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald focus:border-transparent"
                    placeholder="votre.email@exemple.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Téléphone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald focus:border-transparent"
                    placeholder="+237 6XX XXX XXX"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Sujet *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald focus:border-transparent"
                    placeholder="Sujet de votre message"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald focus:border-transparent resize-none"
                    placeholder="Votre message..."
                  />
                </div>

                <Button
                  type="submit"
                  disabled={contactMutation.isPending}
                  className="w-full cosba-emerald text-white hover:bg-emerald-light"
                >
                  {contactMutation.isPending ? "Envoi..." : "Envoyer le Message"}
                </Button>
              </form>
            </div>

            {/* Map */}
            <div>
              <h2 className="text-3xl font-bold text-emerald mb-8">Localisation</h2>
              <div className="w-full h-96 bg-gray-200 rounded-lg overflow-hidden shadow-lg">
                <iframe
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3973.1234567890123!2d9.7612!3d4.0511!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x10651e1234567890%3A0x1234567890abcdef!2sNyalla%20Kambo%2C%20Douala!5e0!3m2!1sfr!2scm!4v1234567890123"
                />
              </div>
              <div className="mt-8 space-y-4">
                <Card className="p-6 border-l-4 border-gold">
                  <h3 className="font-bold text-emerald mb-2">Accès Facile</h3>
                  <p className="text-gray-700 text-sm">
                    Notre campus est facilement accessible par la route N3, à proximité des quartiers de Japoma et Yassa.
                  </p>
                </Card>
                <Card className="p-6 border-l-4 border-gold">
                  <h3 className="font-bold text-emerald mb-2">Parking Disponible</h3>
                  <p className="text-gray-700 text-sm">
                    Nous disposons d'un parking spacieux pour les parents lors des visites et des événements scolaires.
                  </p>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section className="py-12 cosba-emerald">
        <div className="container text-center">
          <p className="text-lg mb-4 text-white">Vous préférez communiquer par WhatsApp?</p>
          <a
            href="https://wa.me/237675101454"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-white text-emerald px-8 py-3 rounded-lg font-bold hover:bg-gold transition-smooth"
          >
            Contactez-nous sur WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}
