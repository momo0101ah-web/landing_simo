"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { ArrowRight, CheckCircle, ShieldCheck, Star, Play } from "lucide-react";
import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";

export default function Hero() {
    const [isDemoOpen, setIsDemoOpen] = useState(false);

    return (
        <section className="relative min-h-screen w-full overflow-hidden bg-background pt-20 lg:pt-0 flex items-center">
            {/* Background Gradients */}
            <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-secondary/20 rounded-full blur-[100px] pointer-events-none" />

            <div className="container relative z-10 mx-auto px-4 lg:px-8">
                <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="flex flex-col gap-8"
                    >
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            <Badge variant="outline" className="w-fit px-4 py-1 text-sm border-primary/50 text-primary bg-primary/10 backdrop-blur-md">
                                ✨ Déjà +50 entreprises de couverture
                            </Badge>
                        </motion.div>

                        <h1 className="text-5xl font-bold leading-tight tracking-tight lg:text-7xl text-white">
                            Générez <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">200k€ de CA</span><br />
                            avec l'IA pour Couvreurs
                        </h1>

                        <p className="text-xl text-muted max-w-lg leading-relaxed">
                            ToitureAI automatise votre génération de leads, vos devis et votre gestion.
                            <br />
                            <strong className="text-white">Résultat:</strong> +10h/semaine et +50 clients qualifiés par mois.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 mt-4">
                            <Button size="xl" variant="primary" onClick={() => setIsDemoOpen(true)} className="group bg-gradient-to-r from-primary to-primary-dark hover:opacity-90 border-0 shadow-[0_0_20px_-5px_var(--primary)]">
                                🚀 Voir la Démo (2 min)
                                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                            </Button>
                            <Button size="xl" variant="outline" onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })} className="border-white/20 text-white hover:bg-white/10">
                                💰 Voir les Prix
                            </Button>
                        </div>

                        <div className="flex flex-wrap gap-6 mt-8 text-sm font-medium text-muted">
                            <div className="flex items-center gap-2">
                                <Star className="h-5 w-5 text-warning fill-warning" />
                                4.9/5 sur Google (127 avis)
                            </div>
                            <div className="flex items-center gap-2">
                                <ShieldCheck className="h-5 w-5 text-primary" />
                                Données sécurisées RGPD
                            </div>
                            <div className="flex items-center gap-2">
                                <CheckCircle className="h-5 w-5 text-success" />
                                Installation en 24h
                            </div>
                        </div>
                    </motion.div>

                    {/* Visual Placeholder (Glassmorphism Card instead of 3D) */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative hidden lg:block"
                    >
                        <div className="relative z-10 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl p-2 aspect-square lg:aspect-[4/3] overflow-hidden group">
                            {/* Abstract UI representation */}
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 opacity-50 group-hover:opacity-100 transition-opacity duration-500" />

                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-md border border-white/20 shadow-[0_0_30px_-5px_rgba(255,255,255,0.3)] cursor-pointer hover:scale-110 transition-transform" onClick={() => setIsDemoOpen(true)}>
                                <Play className="w-8 h-8 text-white fill-white ml-1" />
                            </div>

                            {/* Decorative UI Lines */}
                            <div className="absolute bottom-8 left-8 right-8 h-32 bg-gradient-to-t from-background/80 to-transparent rounded-b-xl border-b border-white/5" />
                        </div>

                        {/* Glowing orb behind */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-r from-primary/30 to-secondary/30 blur-[80px] -z-10 rounded-full" />
                    </motion.div>
                </div>
            </div>

            {/* Demo Modal */}
            <Modal isOpen={isDemoOpen} onClose={() => setIsDemoOpen(false)} title="Réserver une Démo">
                <div className="space-y-4">
                    <p className="text-muted-foreground">
                        Laissez vos coordonnées pour accéder à la vidéo de démonstration et recevoir notre guide PDF.
                    </p>
                    <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                        <Input label="Nom complet" placeholder="Jean Dupont" />
                        <Input label="Email professionnel" type="email" placeholder="jean@toiture-dupont.fr" />
                        <Input label="Téléphone" type="tel" placeholder="06 12 34 56 78" />
                        <Button type="submit" className="w-full" size="lg">
                            Accéder à la Démo
                        </Button>
                    </form>
                </div>
            </Modal>
        </section>
    );
}
