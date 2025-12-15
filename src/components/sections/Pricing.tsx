"use client";

import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Check } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";

export default function Pricing() {
    return (
        <section id="pricing" className="py-24 bg-background relative overflow-hidden">
            {/* Glow effect */}
            <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold mb-4 text-white">Investissement & Retour sur Investissement</h2>
                    <p className="text-muted text-lg">Un prix simple, un ROI massif.</p>
                </div>

                <div className="grid lg:grid-cols-2 gap-8 mb-16">
                    {/* Pricing Card */}
                    <Card className="border-2 border-primary relative overflow-hidden bg-surface/50 backdrop-blur-sm">
                        <div className="absolute top-0 right-0 bg-primary text-white px-4 py-1 text-sm font-bold rounded-bl-lg">
                            🏆 RECOMMANDÉ
                        </div>
                        <CardHeader className="text-center pb-2">
                            <h3 className="text-2xl font-bold text-white">ToitureAI Complet</h3>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex flex-col items-center justify-center space-y-2">
                                <div className="text-center">
                                    <span className="text-4xl font-bold text-white">2,997€</span>
                                    <span className="text-muted ml-2">Setup initial</span>
                                    <p className="text-xs text-muted">(Installation + Formation + Personnalisation)</p>
                                </div>
                                <div className="text-2xl font-bold text-muted">+</div>
                                <div className="text-center">
                                    <span className="text-4xl font-bold text-white">497€</span>
                                    <span className="text-muted ml-2">/mois</span>
                                    <p className="text-xs text-muted">(Support + Maintenance + Mises à jour)</p>
                                </div>
                            </div>

                            <ul className="space-y-3">
                                {[
                                    "Lead Generation IA (50 leads/mois)",
                                    "Devis & Factures Automatiques",
                                    "Dashboard Temps Réel",
                                    "Relances Emails Automatiques",
                                    "Gestion Chantiers",
                                    "Rapports Mensuels PDF",
                                    "Formation Vidéo Complète (2h)",
                                    "Support Prioritaire (24h)",
                                    "Mises à Jour Incluses",
                                    "Garantie Satisfait ou Remboursé 30j"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-2 text-gray-200">
                                        <Check className="w-5 h-5 text-success shrink-0" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>

                            <Button size="xl" variant="primary" className="w-full shadow-[0_0_20px_-5px_var(--primary)]">
                                Démarrer Maintenant →
                            </Button>

                            <p className="text-center text-sm text-muted">
                                🛡️ <strong>Garantie 30 jours</strong><br />
                                Pas satisfait? Remboursement intégral, sans questions.
                            </p>
                        </CardContent>
                    </Card>

                    {/* ROI Card */}
                    <Card className="bg-surface/30 border-white/10 backdrop-blur-sm">
                        <CardHeader>
                            <CardTitle className="text-white">💰 Votre Retour sur Investissement</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="font-medium text-gray-300">Investissement An 1:</span>
                                    <div className="text-right">
                                        <span className="text-danger font-bold block">-8,961€</span>
                                        <span className="text-xs text-muted">(2,997€ + 497€×12)</span>
                                    </div>
                                </div>

                                <div className="h-px bg-white/10" />

                                <div className="flex justify-between items-center bg-success/10 p-3 rounded-lg border border-success/20">
                                    <span className="font-bold text-white">CA Additionnel An 1:</span>
                                    <div className="text-right">
                                        <span className="text-success font-bold block text-lg">+200,000€</span>
                                        <span className="text-xs text-success/70">(Moyenne constatée)</span>
                                    </div>
                                </div>

                                <div className="flex justify-between items-center">
                                    <span className="font-medium text-gray-300">Temps économisé:</span>
                                    <div className="text-right">
                                        <span className="font-bold block text-white">520h/an</span>
                                        <span className="text-xs text-muted">(10h×52 semaines)</span>
                                    </div>
                                </div>

                                <div className="flex justify-between items-center">
                                    <span className="font-medium text-gray-300">Leads perdus évités:</span>
                                    <span className="text-success font-bold">+15,000€/an</span>
                                </div>

                                <div className="h-px bg-white/10" />

                                <div className="flex justify-between items-center p-4 bg-primary/10 rounded-xl border border-primary/20">
                                    <span className="font-bold text-xl text-white">ROI NET:</span>
                                    <div className="text-right">
                                        <span className="text-success font-bold text-2xl block">+209,039€</span>
                                        <Badge variant="success" className="bg-success text-white">ROI: 2,333%</Badge>
                                    </div>
                                </div>
                            </div>
                            <p className="text-xs text-muted text-center mt-4">
                                *Basé sur moyenne de nos 50+ clients entreprises 5-20 employés
                            </p>
                        </CardContent>
                    </Card>
                </div>

                {/* Comparison Table */}
                <div className="overflow-x-auto">
                    <h3 className="text-2xl font-bold mb-6 text-center text-white">Comparaison: Avec vs Sans ToitureAI</h3>
                    <table className="w-full max-w-4xl mx-auto border-collapse">
                        <thead>
                            <tr className="border-b border-white/10">
                                <th className="p-4 text-left text-white">Métrique</th>
                                <th className="p-4 text-left text-danger">❌ Sans ToitureAI</th>
                                <th className="p-4 text-left text-success">✅ Avec ToitureAI</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                            <tr>
                                <td className="p-4 font-medium text-gray-300">Leads/mois</td>
                                <td className="p-4 text-muted">10-15</td>
                                <td className="p-4 font-bold text-success">50-70</td>
                            </tr>
                            <tr>
                                <td className="p-4 font-medium text-gray-300">Taux de conversion</td>
                                <td className="p-4 text-muted">15%</td>
                                <td className="p-4 font-bold text-success">35%</td>
                            </tr>
                            <tr>
                                <td className="p-4 font-medium text-gray-300">Temps devis</td>
                                <td className="p-4 text-muted">2h</td>
                                <td className="p-4 font-bold text-success">2 min</td>
                            </tr>
                            <tr>
                                <td className="p-4 font-medium text-gray-300">Leads perdus</td>
                                <td className="p-4 text-muted">50%</td>
                                <td className="p-4 font-bold text-success">5%</td>
                            </tr>
                            <tr>
                                <td className="p-4 font-medium text-gray-300">Visibilité KPIs</td>
                                <td className="p-4 text-muted">Aucune</td>
                                <td className="p-4 font-bold text-success">Temps réel</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    );
}
