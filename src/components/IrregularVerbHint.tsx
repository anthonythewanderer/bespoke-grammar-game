import { Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface IrregularVerbHintProps {
  tense: "imparfait" | "subjonctif" | "imperatif";
}

export const IrregularVerbHint = ({ tense }: IrregularVerbHintProps) => {
  const hints = {
    imparfait: {
      title: "💡 Aide: Verbes Irréguliers à l'Imparfait",
      description: "Même les verbes irréguliers suivent la règle à l'imparfait!",
      verbs: [
        {
          verb: "être",
          stem: "ét-",
          conjugations: ["j'étais", "tu étais", "il/elle était", "nous étions", "vous étiez", "ils/elles étaient"]
        },
        {
          verb: "avoir",
          stem: "av-",
          conjugations: ["j'avais", "tu avais", "il/elle avait", "nous avions", "vous aviez", "ils/elles avaient"]
        },
        {
          verb: "faire",
          stem: "fais-",
          conjugations: ["je faisais", "tu faisais", "il/elle faisait", "nous faisions", "vous faisiez", "ils/elles faisaient"]
        },
        {
          verb: "aller",
          stem: "all-",
          conjugations: ["j'allais", "tu allais", "il/elle allait", "nous allions", "vous alliez", "ils/elles allaient"]
        },
        {
          verb: "venir",
          stem: "ven-",
          conjugations: ["je venais", "tu venais", "il/elle venait", "nous venions", "vous veniez", "ils/elles venaient"]
        }
      ],
      tip: "🎯 Astuce: Prends le 'nous' au présent, enlève '-ons', ajoute les terminaisons: -ais, -ais, -ait, -ions, -iez, -aient"
    },
    subjonctif: {
      title: "💡 Aide: Verbes Irréguliers au Subjonctif",
      description: "Ces verbes ont des formes spéciales au subjonctif.",
      verbs: [
        {
          verb: "être",
          stem: "soi-",
          conjugations: ["que je sois", "que tu sois", "qu'il/elle soit", "que nous soyons", "que vous soyez", "qu'ils/elles soient"]
        },
        {
          verb: "avoir",
          stem: "ai-",
          conjugations: ["que j'aie", "que tu aies", "qu'il/elle ait", "que nous ayons", "que vous ayez", "qu'ils/elles aient"]
        },
        {
          verb: "faire",
          stem: "fass-",
          conjugations: ["que je fasse", "que tu fasses", "qu'il/elle fasse", "que nous fassions", "que vous fassiez", "qu'ils/elles fassent"]
        },
        {
          verb: "aller",
          stem: "aill-",
          conjugations: ["que j'aille", "que tu ailles", "qu'il/elle aille", "que nous allions", "que vous alliez", "qu'ils/elles aillent"]
        },
        {
          verb: "pouvoir",
          stem: "puiss-",
          conjugations: ["que je puisse", "que tu puisses", "qu'il/elle puisse", "que nous puissions", "que vous puissiez", "qu'ils/elles puissent"]
        },
        {
          verb: "savoir",
          stem: "sach-",
          conjugations: ["que je sache", "que tu saches", "qu'il/elle sache", "que nous sachions", "que vous sachiez", "qu'ils/elles sachent"]
        }
      ],
      tip: "⚠️ Attention: 'être' et 'avoir' sont très irréguliers - il faut les mémoriser!"
    },
    imperatif: {
      title: "💡 Aide: Verbes Irréguliers à l'Impératif",
      description: "Quelques verbes ont des formes spéciales à l'impératif.",
      verbs: [
        {
          verb: "être",
          stem: "",
          conjugations: ["sois", "soyons", "soyez"]
        },
        {
          verb: "avoir",
          stem: "",
          conjugations: ["aie", "ayons", "ayez"]
        },
        {
          verb: "savoir",
          stem: "",
          conjugations: ["sache", "sachons", "sachez"]
        },
        {
          verb: "vouloir",
          stem: "",
          conjugations: ["veuille", "veuillons", "veuillez"]
        }
      ],
      tip: "📝 Rappel: L'impératif n'a que 3 formes (tu, nous, vous) et pas de pronom!"
    }
  };

  const currentHints = hints[tense];

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2">
          <Lightbulb className="h-4 w-4" />
          Aide Verbes Irréguliers
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto bg-background">
        <DialogHeader>
          <DialogTitle>{currentHints.title}</DialogTitle>
          <DialogDescription>{currentHints.description}</DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 mt-4">
          {currentHints.verbs.map((verb) => (
            <div key={verb.verb} className="bg-primary/5 p-4 rounded-lg border border-primary/20">
              <h4 className="font-bold text-primary mb-2 text-lg">{verb.verb}</h4>
              <div className="grid grid-cols-2 gap-2 text-sm">
                {verb.conjugations.map((conj, idx) => (
                  <div key={idx} className="text-muted-foreground">
                    • {conj}
                  </div>
                ))}
              </div>
            </div>
          ))}
          
          <div className="bg-accent/20 p-4 rounded-lg border-2 border-accent">
            <p className="text-sm font-medium">{currentHints.tip}</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
