import { useParams, Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { CodeDivider } from "@/components/ui/CodeDivider";
import { TechTag } from "@/components/ui/TechTag";
import { ArrowLeft, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

const projectsData: Record<string, {
  name: string;
  description: string;
  fullDescription: string;
  stack: string[];
  impact: string;
  challenges: string[];
  features: string[];
  github?: string; // Lien vers le write-up / dépôt GitHub (à renseigner)
}> = {
  "laboratoire-soc-wazuh": {
    name: "Laboratoire SOC : Wazuh SIEM/XDR",
    description: "Laboratoire de supervision et de détection d'attaques avec Wazuh, Suricata et pfSense.",
    fullDescription: "Déploiement d'un laboratoire de supervision, de détection et de simulation d'attaque sous VMware (mai 2026). Wazuh (Manager, Indexer, Dashboard) centralise les événements d'un endpoint Windows 11, du trafic analysé par Suricata et des logs du pare-feu pfSense, avec une machine d'attaque Kali Linux pour valider la détection.",
    stack: ["Wazuh", "Suricata", "pfSense", "Sysmon", "VirusTotal", "VMware", "Kali Linux", "Hydra"],
    impact: "Brute force SSH simulé et détecté via les alertes Wazuh et l'Event ID 4625",
    challenges: [
      "Superviser un endpoint Windows 11 depuis un SIEM/XDR",
      "Centraliser les alertes réseau (Suricata) et les logs pare-feu (pfSense)",
      "Écrire des décodeurs et des règles adaptés aux flux autorisés, bloqués et aux authentifications",
      "Valider la détection en simulant une attaque réelle"
    ],
    features: [
      "Déploiement de Wazuh (Manager, Indexer, Dashboard) sous VMware",
      "Intégration de Suricata (IDS) et des logs pfSense avec décodeurs et règles personnalisés",
      "Enrichissement VirusTotal, FIM et ingestion Sysmon",
      "Simulation d'un brute force SSH (Hydra) détecté via les alertes Wazuh et l'Event ID 4625"
    ],
    github: undefined,
  },
  "analyse-ransomware-wannacry": {
    name: "Analyse du ransomware WannaCry",
    description: "Analyse statique et dynamique du malware WannaCry en environnement isolé.",
    fullDescription: "Analyse statique et dynamique d'un échantillon du ransomware WannaCry (décembre 2024), menée en environnement isolé sous FLARE-VM puis complétée par une analyse sandbox sur ANY.RUN. L'objectif : comprendre le comportement du malware et en extraire des indicateurs de compromission exploitables.",
    stack: ["ANY.RUN", "IDA Pro", "Process Monitor", "FLARE-VM", "Detect It Easy"],
    impact: "13 IOC extraits et mappés sur MITRE ATT&CK",
    challenges: [
      "Observer le chiffrement des fichiers en environnement isolé",
      "Comprendre le fonctionnement interne du binaire",
      "Extraire des indicateurs de compromission exploitables",
      "Relier le comportement observé au référentiel MITRE ATT&CK"
    ],
    features: [
      "Analyse dynamique sous FLARE-VM : suivi du chiffrement avec Process Monitor et désassemblage des fonctions clés avec IDA Pro",
      "Analyse sandbox sur ANY.RUN : arbre de processus, extraction de 13 IOC et mapping MITRE ATT&CK",
      "Analyse statique : identification du compilateur et des appels API Windows suspects",
      "Extraction des messages de rançon multilingues"
    ],
    github: undefined,
  },
  "audit-metasploitable": {
    name: "Audit d'une machine vulnérable (Metasploitable)",
    description: "Audit d'une machine volontairement vulnérable : recherche et exploitation de failles avec Metasploit.",
    fullDescription: "Audit d'une machine volontairement vulnérable (Metasploitable) : identification et exploitation de 10 vulnérabilités. La démarche va de la recherche d'exploits à leur exploitation avec Metasploit, et se termine par un write-up détaillé publié sur GitHub.",
    stack: ["Metasploit", "searchsploit", "Exploit-DB"],
    impact: "10 vulnérabilités identifiées et exploitées",
    challenges: [
      "Identifier les vulnérabilités présentes sur la machine cible",
      "Trouver les exploits correspondant à chaque service",
      "Exploiter les services vulnérables de manière méthodique",
      "Documenter chaque étape dans un write-up clair"
    ],
    features: [
      "Recherche d'exploits via searchsploit et Exploit-DB",
      "Exploitation avec Metasploit (msfconsole) des services vulnérables : vsftpd, Telnet, SSH, Samba",
      "Identification et exploitation de 10 vulnérabilités",
      "Write-up détaillé publié sur GitHub"
    ],
    github: undefined,
  }
};

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? projectsData[slug] : null;

  if (!project) {
    return (
      <Layout>
        <section className="py-20">
          <div className="container">
            <div className="text-center">
              <h1 className="text-3xl font-bold text-foreground mb-4">Projet introuvable</h1>
              <p className="text-muted-foreground mb-8">Le projet que vous recherchez n'existe pas.</p>
              <Button asChild>
                <Link to="/work">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Retour aux projets
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="py-20">
        <div className="container max-w-4xl">
          {/* Back Link */}
          <Link 
            to="/work" 
            className="inline-flex items-center font-mono text-sm text-muted-foreground hover:text-primary transition-colors mb-8 opacity-0 animate-fade-in-up"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Retour aux projets
          </Link>

          {/* Project Header */}
          <div className="mb-12 opacity-0 animate-fade-in-up stagger-1">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {project.name}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              {project.fullDescription}
            </p>
            
            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 mb-6">
              {project.stack.map((tech) => (
                <TechTag key={tech}>{tech}</TechTag>
              ))}
            </div>

            {/* Impact */}
            <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
              <span className="font-mono text-sm text-primary">
                <span className="text-muted-foreground">{"//"}</span> Résultat : {project.impact}
              </span>
            </div>
          </div>

          <div className="opacity-0 animate-fade-in-up stagger-2">
            <CodeDivider label="Objectifs" />
          </div>

          {/* Objectifs */}
          <div className="mb-12 opacity-0 animate-fade-in-up stagger-3">
            <ul className="space-y-3">
              {project.challenges.map((challenge, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="font-mono text-primary mt-1">→</span>
                  <span className="text-muted-foreground">{challenge}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="opacity-0 animate-fade-in-up stagger-3">
            <CodeDivider label="Réalisations" />
          </div>

          {/* Réalisations */}
          <div className="mb-12 opacity-0 animate-fade-in-up stagger-4">
            <ul className="space-y-3">
              {project.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="font-mono text-primary mt-1">✓</span>
                  <span className="text-muted-foreground">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 pt-8 border-t border-border opacity-0 animate-fade-in-up stagger-4">
            {project.github ? (
              <Button variant="outline" className="font-mono" asChild>
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  <Github className="mr-2 h-4 w-4" />
                  Voir le write-up
                </a>
              </Button>
            ) : (
              <Button variant="outline" className="font-mono" disabled>
                <Github className="mr-2 h-4 w-4" />
                Voir le write-up
              </Button>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
}