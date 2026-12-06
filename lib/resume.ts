export const resumeHeader = {
  name: "Gökberk Çelebi",
  phone: "+90 505 213 63 33",
  email: "gokberkcelebi@std.iyte.edu.tr",
  location: "İzmir, Türkiye",
  linkedin: "https://www.linkedin.com/in/g%C3%B6kberk-%C3%A7elebi/",
};

export const summary =
  "Bioengineering undergraduate with hands-on experience in protein production and antibody engineering from research lab work, and a computational background in protein sequence and structure analysis. Driven by a strong interest in computational protein design and in applying designed proteins to therapeutic development.";

export type Entry = {
  title: string;
  date: string;
  org?: string;
  subtitle?: string;
  href?: string;
  bullets?: string[];
};

export const education: Entry[] = [
  {
    title: "Izmir Institute of Technology",
    subtitle: "Bachelor of Science in Bioengineering",
    date: "September 2023 – Present",
    bullets: ["GPA 3.41 / 4.0"],
  },
];

export const experience: Entry[] = [
  {
    title: "Undergraduate Researcher",
    org: "Peptide & Protein Engineering Laboratory, IZTECH",
    date: "September 2026 – Present",
    bullets: [
      "Designing an engineered variant of the HIV-1 capsid protein and expressing it as a target for validating capsid-inhibitory candidate molecules.",
      "Carrying out recombinant protein expression, purification and characterization.",
    ],
  },
  {
    title: "Research Intern",
    org: "Antibody Engineering Laboratory, Izmir Biomedicine and Genome Center (Advisor: Dr. Sibel Kalyoncu)",
    date: "August 2026 – September 2026",
    bullets: [
      "Contributed to nanobody discovery against immune-checkpoint targets and to characterizing interactions between checkpoint molecules.",
      "Performed ELISA assays, SDS-PAGE and Western blot analysis, Protein A affinity chromatography and wound healing assays with quantitative image analysis.",
    ],
  },
  {
    title: "Research Intern",
    org: "TÜBİTAK 2247-C STAR Program, IZTECH (Advisor: Asst. Prof. Hümeyra Taşkent Sezgin)",
    date: "January 2026 – July 2026",
    bullets: [
      "Conducted antibody engineering research on nanobodies targeting the HIV-1 capsid protein.",
      "Carried out recombinant protein expression and purification using Ni-NTA affinity and ion exchange chromatography, assessing purity by SDS-PAGE.",
    ],
  },
];

export const projects: Entry[] = [
  {
    title: "Disulfide-Linked Dimeric HIV-1 Capsid Mutant for Inhibitor Screening",
    subtitle: "Co-Researcher, TÜBİTAK 2209-A Research Project (Advisor: Asst. Prof. Hümeyra Taşkent Sezgin)",
    date: "November 2026 – Present",
    bullets: [
      "Introduced A14C and E45C mutations into the HIV-1 capsid gene by site-directed mutagenesis, produced the mutant proteins recombinantly and purified them by ion exchange chromatography.",
      "Will link the two mutants into a disulfide-bonded dimer that reproduces the interface between two neighbouring monomers in the capsid lattice, then screen capsid inhibitor candidates against the mutant dimer by differential scanning fluorimetry (DSF).",
    ],
  },
  {
    title: "SmartEpitope",
    href: "https://smartepitope.gkcelebi.me",
    subtitle: "Personal Epitope Discovery Project, smartepitope.gkcelebi.me",
    date: "March 2026",
    bullets: [
      "Built a platform that predicts candidate binding sites on viral antigens (SARS-CoV-2, SARS-CoV-1, Influenza A) by combining entropy-based conservation scoring with Meta's ESM-2 protein language model.",
      "Benchmarked predictions against IEDB epitope records using an IoU metric and integrated Mol* for interactive 3D structural visualization.",
    ],
  },
];

export const skills = [
  {
    label: "Wet Lab",
    value:
      "Recombinant Protein Expression, Chromatography (Ni-NTA, Ion Exchange, Size Exclusion, Protein A), ELISA, SDS-PAGE, Western Blotting, PCR, DSF, Oligomerization Assays, Phage Display, Mammalian Cell Culture, Wound Healing Assay",
  },
  { label: "Computational", value: "Biopython, AlphaFold, ESM-3, PyMOL, ChimeraX, SnapGene, ImageJ" },
  { label: "Software", value: "GraphPad Prism, Autodesk Fusion, ANSYS, Adobe Suite" },
];

export const languages = [
  { label: "English", value: "Advanced" },
  { label: "Turkish", value: "Native" },
];
