import { Layout } from "@/components/layout/Layout";
import { CodeDivider } from "@/components/ui/CodeDivider";
import { TechTag } from "@/components/ui/TechTag";

const skills = [
  "Détection d'intrusions",
  "Corrélation d'alertes (SIEM)",
  "Analyse de logs et de trafic",
  "Analyse de malwares",
  "Tests d'intrusion",
  "Sécurité réseau",
];

const stack = [
  "Wazuh",
  "Suricata",
  "pfSense",
  "Sysmon",
  "Wireshark",
  "Metasploit",
  "Python",
  "Bash",
  "Linux",
];

export default function About() {
  return (
    <Layout>
      <section className="py-20">
        <div className="container">
          {/* Page Header */}
          <div className="max-w-3xl mb-12 opacity-0 animate-fade-in-up">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              À propos
            </h1>
          </div>

          <div className="grid gap-16 lg:grid-cols-3">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Photo */}
              <div className="mb-8 opacity-0 animate-fade-in-up stagger-1">
                <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-lg overflow-hidden border-2 border-primary/30 transition-all duration-300 hover:border-primary">
                  {/* Remplace par le chemin de ta photo (ex : /photo.jpg dans le dossier public) */}
                  <img
                    src="/bouba.jpeg"
                    alt="Boubacar Guisse - Cybersécurité Blue Team / SOC"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="opacity-0 animate-fade-in-up stagger-1">
                <p className="text-lg text-foreground leading-relaxed">
                  Je suis <span className="text-primary font-medium">Boubacar Guisse</span>,
                  étudiant en Master Cybersécurité basé à Paris, spécialisé en réseaux et
                  sécurité des systèmes. Je me concentre sur la détection d'intrusions et
                  l'analyse de menaces, pour transformer des signaux bruités en alertes
                  exploitables.
                </p>
              </div>

              <div className="opacity-0 animate-fade-in-up stagger-2">
                <p className="text-muted-foreground leading-relaxed">
                  Je construis des laboratoires de supervision, j'analyse des malwares et
                  j'audite des machines vulnérables pour comprendre comment les attaques
                  fonctionnent et, surtout, comment les repérer. Mon parcours combine
                  réseaux, systèmes et développement, avec un fort sens de la veille et de
                  la synthèse.
                </p>
              </div>

              <div className="opacity-0 animate-fade-in-up stagger-3">
                <p className="text-muted-foreground leading-relaxed">
                  Je documente mes analyses sous forme de write-ups détaillés publiés sur
                  GitHub. Je recherche actuellement une alternance en Blue Team / analyste
                  SOC, sur un rythme de 3 semaines en entreprise et 1 semaine à l'école.
                </p>
              </div>

              <div className="opacity-0 animate-fade-in-up stagger-4">
                <CodeDivider label="Philosophie" />
              </div>

              <div className="space-y-4 font-mono text-sm opacity-0 animate-fade-in-up stagger-4">
                <p className="text-muted-foreground transition-colors hover:text-foreground">
                  <span className="text-primary">{"//"}</span> Comprendre l'attaque pour mieux défendre
                </p>
                <p className="text-muted-foreground transition-colors hover:text-foreground">
                  <span className="text-primary">{"//"}</span> Détecter d'abord, analyser ensuite
                </p>
                <p className="text-muted-foreground transition-colors hover:text-foreground">
                  <span className="text-primary">{"//"}</span> Documenter chaque analyse
                </p>
                <p className="text-muted-foreground transition-colors hover:text-foreground">
                  <span className="text-primary">{"//"}</span> Apprendre en pratiquant
                </p>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Skills */}
              <div className="opacity-0 animate-fade-in-up stagger-2">
                <h2 className="font-mono text-sm text-primary mb-4">
                  <span className="text-muted-foreground">/*</span> Compétences <span className="text-muted-foreground">*/</span>
                </h2>
                <ul className="space-y-2">
                  {skills.map((skill) => (
                    <li key={skill} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                      <span className="text-primary mr-2">→</span>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className="opacity-0 animate-fade-in-up stagger-3">
                <h2 className="font-mono text-sm text-primary mb-4">
                  <span className="text-muted-foreground">/*</span> Outils <span className="text-muted-foreground">*/</span>
                </h2>
                <div className="flex flex-wrap gap-2">
                  {stack.map((tech) => (
                    <TechTag key={tech}>{tech}</TechTag>
                  ))}
                </div>
              </div>

              {/* Parcours */}
              <div className="opacity-0 animate-fade-in-up stagger-4">
                <h2 className="font-mono text-sm text-primary mb-4">
                  <span className="text-muted-foreground">/*</span> Parcours <span className="text-muted-foreground">*/</span>
                </h2>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <p>Master Cybersécurité, Oteria (2026 – 2028)</p>
                  <p>Bachelor Cybersécurité, EPITA (2022 – 2025)</p>
                  <p>Bachelor Développement Logiciel, Prague (Fév. 2024 - Juin 2024)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}