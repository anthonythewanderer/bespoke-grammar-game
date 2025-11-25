"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { z } from "zod";
import bespokeLogo from "@/assets/bespoke-logo.png";

const userInfoSchema = z.object({
    name: z.string()
        .trim()
        .min(1, { message: "Le nom est requis" })
        .max(50, { message: "Le nom doit avoir moins de 50 caractères" })
        .regex(/^[a-zA-ZÀ-ÿ\s'-]+$/, { message: "Le nom ne peut contenir que des lettres" }),
    gender: z.enum(["masculine", "feminine"], {
        required_error: "Le genre est requis"
    })
});

const Welcome = () => {
    const router = useRouter();
    const [name, setName] = useState("");
    const [gender, setGender] = useState<"masculine" | "feminine">("masculine");
    const [rememberMe, setRememberMe] = useState(true);

    const handleStart = () => {
        try {
            // Validate input
            const validatedData = userInfoSchema.parse({ name, gender });

            // Store based on Remember Me preference
            if (rememberMe) {
                localStorage.setItem("user-info", JSON.stringify(validatedData));
                sessionStorage.removeItem("user-info");
            } else {
                sessionStorage.setItem("user-info", JSON.stringify(validatedData));
                localStorage.removeItem("user-info");
            }

            toast.success(`Bienvenue ${validatedData.name}! 🎉`);
            router.push("/");
        } catch (error) {
            if (error instanceof z.ZodError) {
                toast.error(error.errors[0].message);
            }
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-accent/5 flex items-center justify-center px-4">
            <Card className="max-w-lg w-full border-2 shadow-xl">
                <CardHeader className="text-center">
                    <div className="flex justify-center mb-4">
                        <a href="https://bespokelearning.io" target="_blank" rel="noopener noreferrer">
                            <Image src={bespokeLogo} alt="Bespoke Learning" className="h-12 w-auto cursor-pointer hover:opacity-80 transition-opacity" />
                        </a>
                    </div>
                    <CardTitle className="text-3xl mb-2 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                        Bienvenue! 🇫🇷
                    </CardTitle>
                    <CardDescription className="text-base">
                        Commence ton aventure d'apprentissage du français
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="name" className="text-base font-semibold">
                            Quel est ton prénom?
                        </Label>
                        <Input
                            id="name"
                            placeholder="Entre ton prénom..."
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            maxLength={50}
                            className="text-base"
                            onKeyDown={(e) => e.key === "Enter" && handleStart()}
                        />
                        <p className="text-xs text-muted-foreground">
                            Nous utiliserons ton prénom pour personnaliser ton expérience
                        </p>
                    </div>

                    <div className="space-y-3">
                        <Label className="text-base font-semibold">
                            Genre (pour les accords en français)
                        </Label>
                        <RadioGroup
                            value={gender}
                            onValueChange={(value) => setGender(value as "masculine" | "feminine")}
                            className="space-y-3"
                        >
                            <div className="flex items-center space-x-3 p-4 rounded-lg border-2 border-border hover:border-primary transition-colors cursor-pointer">
                                <RadioGroupItem value="masculine" id="masculine" />
                                <Label htmlFor="masculine" className="flex-1 cursor-pointer text-base">
                                    Masculin (il/lui)
                                </Label>
                            </div>
                            <div className="flex items-center space-x-3 p-4 rounded-lg border-2 border-border hover:border-primary transition-colors cursor-pointer">
                                <RadioGroupItem value="feminine" id="feminine" />
                                <Label htmlFor="feminine" className="flex-1 cursor-pointer text-base">
                                    Féminin (elle)
                                </Label>
                            </div>
                        </RadioGroup>
                        <p className="text-xs text-muted-foreground">
                            Ceci nous aide à utiliser les bons accords grammaticaux dans les exercices
                        </p>
                    </div>

                    <div className="flex items-center space-x-2 p-4 rounded-lg border bg-muted/30">
                        <Checkbox
                            id="remember"
                            checked={rememberMe}
                            onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                        />
                        <Label
                            htmlFor="remember"
                            className="text-sm cursor-pointer flex-1 leading-tight"
                        >
                            Se souvenir de moi (garde tes informations même après la fermeture du navigateur)
                        </Label>
                    </div>

                    <Button
                        onClick={handleStart}
                        size="lg"
                        className="w-full text-base"
                        disabled={!name.trim()}
                    >
                        Commencer l'Aventure 🚀
                    </Button>

                    <div className="bg-accent/10 p-4 rounded-lg border border-accent/20">
                        <p className="text-sm text-center">
                            <strong>Tu vas apprendre:</strong> L'imparfait, le subjonctif, l'impératif et le passé composé
                        </p>
                    </div>

                    <div className="text-center pt-4 border-t">
                        <p className="text-xs text-muted-foreground">
                            Fourni par{" "}
                            <a
                                href="https://bespokelearning.io"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-primary hover:underline font-semibold"
                            >
                                Bespoke Learning
                            </a>
                        </p>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default Welcome;
