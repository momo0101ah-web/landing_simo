"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Bot, Zap, BarChart3, Mail, TrendingUp } from "lucide-react";

const features = [
    { icon: Bot, text: "Lead Gen IA: 50 leads qualifiés/mois en automatique" },
    { icon: Zap, text: "Devis Automatiques: 2 min au lieu de 2h" },
    { icon: BarChart3, text: "Dashboard Temps Réel: Tous vos KPIs en un coup d'œil" },
    { icon: Mail, text: "Relances Auto: Plus jamais un lead oublié" },
    { icon: TrendingUp, text: "ROI Prouvé: +200k€/an de CA additionnel" },
];

export default function Solution() {
    return (
        <section className="py-24 bg-surface overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold mb-4 text-white">ToitureAI: Le Système Tout-en-Un Qui Change Tout ⚡</h2>
                </div>

                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <div className="space-y-4">
                            <h3 className="text-2xl font-bold text-primary">Un Système Complet, Pas Un Simple Outil</h3>
                            <p className="text-lg text-muted">
                                ToitureAI n'est pas juste un logiciel de plus.
                                C'est votre <strong className="text-white">département marketing + commercial + admin</strong> automatisé par l'IA.
                            </p>
                        </div>

                        <ul className="space-y-4">
                            {features.map((feature, index) => (
                                <motion.li
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="flex items-start gap-3"
                                >
                                    <div className="mt-1 min-w-6">
                                        <feature.icon className="w-6 h-6 text-primary" />
                                    </div>
                                    <span className="text-lg text-gray-200">{feature.text}</span>
                                </motion.li>
                            ))}
                        </ul>

                        <Button size="xl" variant="primary" className="w-full sm:w-auto shadow-[0_0_20px_-5px_var(--primary)]">
                            Je veux ce système →
                        </Button>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        {/* Mockup Placeholder - In a real app, this would be an image or a complex CSS composition */}
                        <div className="relative rounded-2xl border border-white/10 bg-background shadow-2xl overflow-hidden aspect-video group">
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <p className="text-muted font-medium">Dashboard Mockup Animation</p>
                            </div>

                            {/* Decorative elements */}
                            <div className="absolute top-4 left-4 right-4 h-8 bg-white/5 rounded-md shadow-sm flex items-center px-4 gap-2 border border-white/5">
                                <div className="w-3 h-3 rounded-full bg-danger/50" />
                                <div className="w-3 h-3 rounded-full bg-warning/50" />
                                <div className="w-3 h-3 rounded-full bg-success/50" />
                            </div>
                        </div>

                        {/* Floating badge */}
                        <div className="absolute -bottom-6 -right-6 bg-surface p-4 rounded-xl shadow-xl border border-white/10 animate-bounce duration-[3000ms]">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center">
                                    <TrendingUp className="w-6 h-6 text-success" />
                                </div>
                                <div>
                                    <p className="text-xs text-muted">Revenus ce mois</p>
                                    <p className="text-lg font-bold text-success">+42,500€</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
