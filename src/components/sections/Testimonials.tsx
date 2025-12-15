"use client";

import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Star } from "lucide-react";

const testimonials = [
    {
        quote: "Avant ToitureAI, je passais mes week-ends à faire des devis. Maintenant, tout est automatisé et j'ai récupéré 15h par semaine. Mon CA a explosé: +180k€ la première année!",
        author: "Jean Dupont",
        company: "Couverture Dupont - Metz (15 employés)",
        metrics: ["+180k€ CA", "15h/semaine économisées"]
    },
    {
        quote: "Le système de lead generation est une tuerie. J'ai 60 leads qualifiés par mois maintenant, contre 10 avant. Mon carnet de commandes est plein pour 6 mois.",
        author: "Marie Martin",
        company: "Toiture Pro - Nancy (8 employés)",
        metrics: ["60 leads/mois", "6 mois de carnet"]
    },
    {
        quote: "J'étais sceptique au début (encore un logiciel...). Mais ToitureAI a vraiment transformé ma boîte. Le ROI est fou: 2,997€ investis, 220k€ de CA en plus. Do the math!",
        author: "Pierre Lefebvre",
        company: "Lefebvre Couverture - Thionville (22 employés)",
        metrics: ["+220k€ CA", "ROI: 7,357%"]
    }
];

export default function Testimonials() {
    return (
        <section className="py-24 bg-surface relative">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold mb-4 text-white">Ce Que Disent Nos Clients</h2>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((t, i) => (
                        <Card key={i} className="h-full bg-background/50 border-white/5 backdrop-blur-sm">
                            <CardContent className="pt-6 flex flex-col h-full justify-between">
                                <div>
                                    <div className="flex gap-1 mb-4">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <Star key={star} className="w-4 h-4 text-warning fill-warning" />
                                        ))}
                                    </div>
                                    <p className="text-lg italic mb-6 text-gray-300">&quot;{t.quote}&quot;</p>
                                </div>

                                <div>
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">
                                            {t.author.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="font-bold text-white">{t.author}</p>
                                            <p className="text-sm text-muted">{t.company}</p>
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap gap-2">
                                        {t.metrics.map((m, idx) => (
                                            <Badge key={idx} variant="secondary" className="text-xs bg-white/5 text-white border-white/10">
                                                {m}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <div className="flex flex-wrap justify-center gap-4 mt-12">
                    <Badge variant="outline" className="px-4 py-2 text-sm text-gray-400 border-white/10">
                        ⭐⭐⭐⭐⭐ 4.9/5 (127 avis Google)
                    </Badge>
                    <Badge variant="outline" className="px-4 py-2 text-sm text-gray-400 border-white/10">
                        🏆 Solution #1 pour couvreurs en France
                    </Badge>
                    <Badge variant="outline" className="px-4 py-2 text-sm text-gray-400 border-white/10">
                        ✅ +50 entreprises clientes
                    </Badge>
                </div>
            </div>
        </section>
    );
}
