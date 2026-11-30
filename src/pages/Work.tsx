import { Layout } from "@/components/layout/Layout";
import { CodeDivider } from "@/components/ui/CodeDivider";
import { ProjectCard } from "@/components/ui/ProjectCard";

const projects = [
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
  {
    name: "Audit d'une machine vulnérable (Metasploitable)",
    slug: "audit-metasploitable",
    description: "Audit d'une machine volontairement vulnérable : recherche et exploitation de failles avec Metasploit.",
    stack: ["Metasploit", "searchsploit", "Exploit-DB"],
    impact: "10 vulnérabilités identifiées et exploitées",
  },
];

export default function Work() {
  return (
    <Layout>
      <section className="py-20">
        <div className="container">
          {/* Page Header */}
          <div className="max-w-2xl mb-12 opacity-0 animate-fade-in-up">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Projets
            </h1>
            <p className="text-muted-foreground leading-relaxed">
              Une sélection de projets de cybersécurité défensive : supervision et
              détection, analyse de malwares et audit de vulnérabilités. Chaque projet
              est détaillé dans sa propre page.
            </p>
          </div>

          <div className="opacity-0 animate-fade-in-up stagger-1">
            <CodeDivider label="Projets" />
          </div>

          {/* Projects Grid */}
          <div className="grid gap-8">
            {projects.map((project, index) => (
              <div 
                key={project.name}
                className={`opacity-0 animate-fade-in-up stagger-${Math.min(index + 2, 4)}`}
              >
                <ProjectCard {...project} className="hover-lift" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}