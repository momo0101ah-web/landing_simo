"use client";

import { Button } from "@/components/ui/Button";
import { Play } from "lucide-react";

export default function Demo() {
    return (
        <section className="py-24 bg-background">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-4xl font-bold mb-12">Voyez ToitureAI en Action (2 min)</h2>

                <div className="relative max-w-4xl mx-auto aspect-video bg-black rounded-xl overflow-hidden shadow-2xl group cursor-pointer">
                    {/* Video Placeholder */}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/50 group-hover:bg-black/40 transition-colors">
                        <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform">
                            <Play className="w-10 h-10 text-white fill-white ml-1" />
                        </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent text-white text-left">
                        <p className="font-bold">Démo Complète - ToitureAI</p>
                        <p className="text-sm opacity-80">Durée: 2:14</p>
                    </div>
                </div>

                <div className="mt-12">
                    <Button size="xl" variant="primary">
                        Je veux une démo personnalisée (gratuite) →
                    </Button>
                </div>
            </div>
        </section>
    );
}
