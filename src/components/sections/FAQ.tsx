"use client";

import { useState } from "react";
import { AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/Accordion";

const faqs = [
    {
        question: "💰 C'est quoi le prix exact? Y a-t-il des frais cachés?",
        answer: "Prix transparent: 2,997€ setup initial + 497€/mois. ZÉRO frais caché. Pas de frais par lead, pas de frais par utilisateur. Garantie satisfait ou remboursé 30 jours."
    },
    {
        question: "⏰ Combien de temps prend l'installation?",
        answer: "Installation complète en 24h. Jour 1: Installation technique (2h) + Formation vidéo (2h). Vous êtes opérationnel immédiatement."
    },
    {
        question: "🤔 Je ne suis pas tech du tout, c'est compliqué?",
        answer: "Non, c'est fait pour des patrons, pas des geeks. Interface ultra-simple. Formation vidéo de 2h incluse. Support prioritaire 24h si besoin."
    },
    {
        question: "📊 Est-ce que ça marche vraiment? Quels résultats?",
        answer: "Résultats moyens constatés (50+ clients): +50 leads qualifiés/mois, +35% taux de conversion, +200k€ CA additionnel/an."
    },
    {
        question: "🔒 Mes données sont-elles sécurisées?",
        answer: "100% sécurisé et conforme RGPD. Hébergement en France. Chiffrement SSL."
    }
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="py-24 bg-background">
            <div className="container mx-auto px-4 max-w-3xl">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold mb-4 text-white">Questions Fréquentes</h2>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <AccordionItem key={index} className="bg-surface/50 px-6 rounded-lg border border-white/5">
                            <AccordionTrigger
                                isOpen={openIndex === index}
                                onToggle={() => setOpenIndex(openIndex === index ? null : index)}
                                className="text-white hover:no-underline hover:text-primary transition-colors"
                            >
                                {faq.question}
                            </AccordionTrigger>
                            <AccordionContent isOpen={openIndex === index}>
                                <p className="text-muted">{faq.answer}</p>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </div>
            </div>
        </section>
    );
}
