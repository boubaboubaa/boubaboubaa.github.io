import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { CodeDivider } from "@/components/ui/CodeDivider";
import { CodeLabel } from "@/components/ui/CodeLabel";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { TypingCursor } from "@/components/ui/TypingCursor";
import { ArrowRight } from "lucide-react";

const featuredProjects = [
 {
  name: "Laboratoire SOC : Wazuh SIEM/XDR",
  slug: "laboratoire-soc-wazuh",
  description: "Laboratoire de supervision et de détection d'attaques avec Wazuh, Suricata et pfSense.",
  stack: ["Wazuh", "Suricata", "pfSense", "Sysmon"],
  impact: "Brute force SSH simulé et détecté",
},
{
  name: "Analyse du ransomware WannaCry",
  slug: "analyse-ransomware-wannacry",
  description: "Analyse statique et dynamique du malware WannaCry en environnement isolé.",
  stack: ["ANY.RUN", "IDA Pro", "FLARE-VM", "Process Monitor"],
  impact: "13 IOC extraits, mapping MITRE ATT&CK",
},
 
  
];

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center bg-grid">
        <div className="container">
          <div className="max-w-3xl opacity-0 animate-fade-in-up">
            {/* Code-style label */}
            <CodeLabel className="mb-6">Étudiant en cybersécurité</CodeLabel>

            {/* Headline with typing cursor */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              Boubacar GUISSE.
              <br />
              <span className="text-muted-foreground">Analyste SOC / Pentester web</span>
              <TypingCursor />
            </h1>

            {/* Subheadline */}
            <p className="text-lg text-muted-foreground mb-8 max-w-xl leading-relaxed opacity-0 animate-fade-in-up stagger-1">
              Étudiant en Master Cybersécurité basé à Paris, spécialisé en détection 
              d'intrusions et en analyse de menaces. Je construis des laboratoires, 
              analyse des malwares et surveille des environnements pour 
              transformer des signaux bruités en alertes exploitables. 
              À la croisée du réseau, des systèmes et de la sécurité défensive.
            </p>

            {/* CTA */}
            <div className="opacity-0 animate-fade-in-up stagger-2">
              <Button asChild size="lg" className="font-mono transition-transform hover:scale-105">
                <Link to="/work">
                  Voir les projets
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20">
        <div className="container">
          <div className="opacity-0 animate-fade-in-up">
            <CodeDivider label="Mes projets" />
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {featuredProjects.map((project, index) => (
              <div 
                key={project.name} 
                className={`opacity-0 animate-fade-in-up stagger-${index + 1}`}
              >
                <ProjectCard {...project} className="hover-lift" />
              </div>
            ))}
          </div>

          {/* View All Link */}
          <div className="mt-12 text-center opacity-0 animate-fade-in-up stagger-4">
            <Link 
              to="/work" 
              className="inline-flex items-center font-mono text-sm text-muted-foreground hover:text-primary transition-colors link-underline"
            >
              <span className="text-primary mr-2">{"//"}</span>
              Voir tous les projets
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
