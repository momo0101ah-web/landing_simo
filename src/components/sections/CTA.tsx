"use client";

import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

export default function CTA() {
    return (
        <section className="py-24 relative overflow-hidden">
            {/* Background with gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-secondary/20 z-0" />

            <div className="container mx-auto px-4 relative z-10 text-center">
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
                    Prêt à Automatiser Votre Croissance?
                </h2>
                <p className="text-xl text-muted max-w-2xl mx-auto mb-10">
                    Rejoignez les 50+ couvreurs qui génèrent déjà 200k€/an de plus grâce à ToitureAI.
                    Installation en 24h. Satisfait ou remboursé.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button size="xl" variant="primary" className="shadow-[0_0_20px_-5px_var(--primary)]">
                        🚀 Démarrer Maintenant
                        <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                    <Button size="xl" variant="outline" className="bg-background/50 backdrop-blur-sm border-white/20 text-white hover:bg-white/10">
                        📞 Parler à un Expert
                    </Button>
                </div>

                <p className="mt-6 text-sm text-muted">
                    Aucune carte bancaire requise pour la démo.
                </p>
            </div>
        </section>
    );
}
