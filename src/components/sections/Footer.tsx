"use client";

import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-background border-t border-white/10 pt-16 pb-8">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-2">
                        <h3 className="text-2xl font-bold text-white mb-4">ToitureAI</h3>
                        <p className="text-muted max-w-sm">
                            Le premier système d'intelligence artificielle dédié aux entreprises de couverture.
                            Automatisez vos leads, vos devis et votre croissance.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-white mb-4">Produit</h4>
                        <ul className="space-y-2 text-muted">
                            <li><a href="#" className="hover:text-primary transition-colors">Fonctionnalités</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Témoignages</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Prix</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Démo</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-white mb-4">Légal</h4>
                        <ul className="space-y-2 text-muted">
                            <li><a href="#" className="hover:text-primary transition-colors">Mentions Légales</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">CGV</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Politique de Confidentialité</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-muted">
                        © 2024 ToitureAI. Tous droits réservés.
                    </p>

                    <div className="flex gap-4">
                        <a href="#" className="text-muted hover:text-primary transition-colors"><Twitter className="w-5 h-5" /></a>
                        <a href="#" className="text-muted hover:text-primary transition-colors"><Linkedin className="w-5 h-5" /></a>
                        <a href="#" className="text-muted hover:text-primary transition-colors"><Facebook className="w-5 h-5" /></a>
                        <a href="#" className="text-muted hover:text-primary transition-colors"><Instagram className="w-5 h-5" /></a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
