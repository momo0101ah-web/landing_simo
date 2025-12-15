"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Clock, TrendingDown, EyeOff } from "lucide-react";

const problems = [
    {
        icon: Clock,
        title: "10h/semaine perdues en admin",
        description: "Devis à la main, relances clients oubliées, facturation chaotique... Votre temps est mangé par des tâches répétitives.",
        stat: "Coût: -15,000€/an de CA perdu",
        variant: "danger" as const,
    },
    {
        icon: TrendingDown,
        title: "50% des leads perdus",
        description: "Vous mettez 3 jours à répondre, le prospect a déjà choisi un concurrent. Vous ratez des chantiers à 30k€ par manque de suivi.",
        stat: "Coût: -200,000€/an de chantiers ratés",
        variant: "danger" as const,
    },
    {
        icon: EyeOff,
        title: "Zéro visibilité sur votre activité",
        description: "Combien de leads ce mois? Quel taux de conversion? Vous pilotez à l'aveugle sans dashboard.",
        stat: "Résultat: Décisions au feeling, pas aux données",
        variant: "warning" as const,
    },
];

export default function Problems() {
    return (
        <section className="py-24 bg-surface">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold mb-4">Vous Reconnaissez Ces Problèmes? 😓</h2>
                    <p className="text-xl text-muted-foreground">Le quotidien de 90% des patrons de couverture sans système.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {problems.map((problem, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                        >
                            <Card className="h-full hover:shadow-lg transition-shadow duration-300 border-t-4 border-t-danger">
                                <CardHeader>
                                    <div className="w-12 h-12 rounded-full bg-danger/10 flex items-center justify-center mb-4">
                                        <problem.icon className="w-6 h-6 text-danger" />
                                    </div>
                                    <CardTitle className="text-xl mb-2">{problem.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground mb-6">{problem.description}</p>
                                    <Badge variant="destructive" className="w-full justify-center py-1">
                                        {problem.stat}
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
