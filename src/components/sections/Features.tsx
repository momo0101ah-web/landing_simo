"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Bot, Zap, BarChart3, Mail, Calendar, FileText } from "lucide-react";

const features = [
    {
        title: "Génération de Leads IA",
        description: "Notre IA analyse 1000+ sources par jour et vous envoie 50 leads qualifiés/mois prêts à convertir.",
        badge: "+50 leads/mois",
        icon: Bot,
        color: "text-blue-500",
        bg: "bg-blue-500/10",
        border: "border-blue-500/20"
    },
    {
        title: "Devis Automatiques",
        description: "Plus besoin de passer 2h sur Excel. L'IA génère vos devis en 2 min avec calculs précis.",
        badge: "10h/semaine économisées",
        icon: Zap,
        color: "text-orange-500",
        bg: "bg-orange-500/10",
        border: "border-orange-500/20"
    },
    {
        title: "Dashboard Temps Réel",
        description: "Visualisez tous vos KPIs: CA, leads, taux de conversion. Prenez les bonnes décisions.",
        badge: "100% visibilité",
        icon: BarChart3,
        color: "text-emerald-500",
        bg: "bg-emerald-500/10",
        border: "border-emerald-500/20"
    },
    {
        title: "Relances Automatiques",
        description: "Fini les leads oubliés. Le système relance automatiquement à J+3, J+7, J+15.",
        badge: "+40% taux de conversion",
        icon: Mail,
        color: "text-red-500",
        bg: "bg-red-500/10",
        border: "border-red-500/20"
    },
    {
        title: "Gestion Chantiers",
        description: "Suivez l'avancement de chaque chantier, les paiements, les deadlines.",
        badge: "Organisation optimale",
        icon: Calendar,
        color: "text-purple-500",
        bg: "bg-purple-500/10",
        border: "border-purple-500/20"
    },
    {
        title: "Rapports Mensuels PDF",
        description: "Recevez chaque 1er du mois un rapport complet: performance, CA, top clients.",
        badge: "Pilotage data-driven",
        icon: FileText,
        color: "text-pink-500",
        bg: "bg-pink-500/10",
        border: "border-pink-500/20"
    }
];

export default function Features() {
    return (
        <section className="py-24 bg-background relative overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] -translate-y-1/2 pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold mb-4 text-white">Comment ToitureAI Transforme Votre Entreprise</h2>
                    <p className="text-muted text-lg max-w-2xl mx-auto">Une suite d'outils puissants pour automatiser votre croissance.</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card className={`h-full hover:shadow-2xl transition-all duration-300 group bg-surface/50 backdrop-blur-sm border-white/5 hover:border-white/10`}>
                                <CardHeader>
                                    <div className={`w-14 h-14 rounded-xl ${feature.bg} ${feature.border} border flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                                        <feature.icon className={`w-7 h-7 ${feature.color}`} />
                                    </div>
                                    <CardTitle className="text-xl mb-2 text-white">{feature.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted mb-6 leading-relaxed">{feature.description}</p>
                                    <Badge variant="secondary" className="w-full justify-center py-1.5 bg-white/5 hover:bg-white/10 text-white border-white/10">
                                        {feature.badge}
                                    </Badge>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
