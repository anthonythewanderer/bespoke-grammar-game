import { Link, useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Brain, Megaphone, Calendar, BarChart3, Settings, Shuffle } from "lucide-react";
import { useEffect } from "react";
import { useUserInfo } from "@/hooks/useUserInfo";
import bespokeLogo from "@/assets/bespoke-logo.png";

const Index = () => {
  const navigate = useNavigate();
  const { userInfo, clearUserInfo, isLoading } = useUserInfo();

  useEffect(() => {
    if (!isLoading && !userInfo) {
      navigate("/welcome");
    }
  }, [userInfo, isLoading, navigate]);

  if (isLoading || !userInfo) {
    return null;
  }

  const tenses = [
    {
      id: "imparfait",
      title: "L'Imparfait",
      description: "Apprenez à utiliser l'imparfait pour décrire des actions passées",
      icon: BookOpen,
      color: "text-primary",
      path: "/imparfait",
    },
    {
      id: "subjonctif",
      title: "Le Subjonctif",
      description: "Maîtrisez le subjonctif pour exprimer le doute et les émotions",
      icon: Brain,
      color: "text-secondary",
      path: "/subjonctif",
    },
    {
      id: "imperatif",
      title: "L'Impératif",
      description: "Donnez des ordres et des conseils avec l'impératif",
      icon: Megaphone,
      color: "text-accent",
      path: "/imperatif",
    },
    {
      id: "passe-compose",
      title: "Le Passé Composé",
      description: "Maîtrisez le passé composé et DR & MRS VANDERTRAMP",
      icon: Calendar,
      color: "text-success",
      path: "/passe-compose",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-accent/5">
      <div className="container mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-8">
          <a href="https://bespokelearning.io" target="_blank" rel="noopener noreferrer">
            <img src={bespokeLogo} alt="Bespoke Learning" className="h-10 cursor-pointer hover:opacity-80 transition-opacity" />
          </a>
          <Button
            variant="ghost" 
            size="sm" 
            onClick={() => {
              clearUserInfo();
              navigate("/welcome");
            }}
            className="gap-2"
          >
            <Settings className="h-4 w-4" />
            Changer de profil
          </Button>
        </div>
        
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Bonjour {userInfo.name}! 🇫🇷
          </h1>
          <p className="text-xl text-muted-foreground mb-2">
            {userInfo.gender === "masculine" ? "Prêt" : "Prête"} à maîtriser les temps français?
          </p>
          <p className="text-lg text-muted-foreground mb-4">
            L'imparfait, le subjonctif, l'impératif et le passé composé n'auront plus de secrets pour toi!
          </p>
          <div className="flex gap-4 justify-center mt-4">
            <Link to="/mixed-review">
              <Button size="lg" className="gap-2">
                <Shuffle className="h-5 w-5" />
                Révision Mixte
              </Button>
            </Link>
            <Link to="/summary">
              <Button variant="outline" size="lg" className="gap-2">
                <BarChart3 className="h-5 w-5" />
                Voir Mes Résultats
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {tenses.map((tense, index) => {
            const Icon = tense.icon;
            return (
              <Card
                key={tense.id}
                className="hover:scale-105 transition-all duration-300 hover:shadow-xl border-2"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardHeader>
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${tense.id === 'imparfait' ? 'from-primary to-primary/70' : tense.id === 'subjonctif' ? 'from-secondary to-secondary/70' : tense.id === 'imperatif' ? 'from-accent to-accent/70' : 'from-success to-success/70'} flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-2xl">{tense.title}</CardTitle>
                  <CardDescription className="text-base">
                    {tense.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Link to={tense.path}>
                    <Button className="w-full" size="lg">
                      Commencer
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <Card className="max-w-2xl mx-auto bg-card/50 backdrop-blur">
            <CardHeader>
              <CardTitle>💡 Conseils pour toi, {userInfo.name}</CardTitle>
            </CardHeader>
            <CardContent className="text-left space-y-2">
              <p>✓ Lis bien chaque leçon avant de faire les exercices</p>
              <p>✓ N'hésite pas à refaire les exercices pour améliorer ton score</p>
              <p>✓ Prends ton temps et réfléchis bien à chaque réponse</p>
              <p>✓ Les exemples t'aideront à comprendre quand utiliser chaque temps</p>
              <p>✓ N'oublie pas: la pratique rend parfait! Tu vas y arriver! 💪</p>
            </CardContent>
          </Card>
        </div>

        <footer className="mt-12 text-center pb-8">
          <p className="text-sm text-muted-foreground">
            Cette application est fournie par{" "}
            <a 
              href="https://bespokelearning.io" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary hover:underline font-semibold"
            >
              Bespoke Learning
            </a>
            . Cliquez ici pour en savoir plus.
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Index;
