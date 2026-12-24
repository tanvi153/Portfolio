import beeskilledCert from "../assets/certificates/beeskilled.jpg";
import brainhubCert from "../assets/certificates/brainhub.jpg";
import certedCert from "../assets/certificates/certed-ml-devops.jpg";
import ducatCert from "../assets/certificates/ducat-nlp-rag.jpg";
import codexCert from "../assets/certificates/codex-hackathon.jpg";
import bharatXrCert from "../assets/certificates/bharatxr-ar.jpg";
import metaverseCert from "../assets/certificates/metaverse-ar-vr.jpg";

// Verified training programs & certifications — focused on learnings & outcomes.
export const EXPERIENCES = [
  {
    id: "beeskilled",
    role: "Machine Learning & AI Trainee",
    organization: "BeeSkilled",
    type: "45-Day Training Program",
    period: "20 Sep 2026 – 1 Nov 2026",
    summary:
      "Focused on end-to-end unsupervised learning workflows and turning analytical models into usable backend applications.",
    highlights: [
      "Strengthened skills in exploratory data analysis, feature scaling, and evaluating clustering quality across multiple metrics.",
      "Gained practical experience translating raw analytical segments into clear insights served through FastAPI workflows.",
    ],
    certificate: {
      title: "Machine Learning & AI — Completion Certificate",
      issuer: "BeeSkilled · Issued 29 October 2026",
      image: beeskilledCert,
    },
  },
  {
    id: "brainhub",
    role: "Data Science Trainee",
    organization: "the brainhub | TECHNOLOGIES",
    type: "45-Day Training Program",
    period: "Jul 2025 – Aug 2025",
    summary:
      "Focused on applied supervised learning, careful data preprocessing, and evaluating classification models beyond raw accuracy.",
    highlights: [
      "Learned to audit noisy data, handle anomalies and scaling cleanly, and avoid leakage during model preparation.",
      "Built confidence comparing classifiers using precision, recall, and ROC-AUC for reliable decision-making.",
    ],
    certificate: {
      title: "Data Science & Machine Learning — Completion Certificate",
      issuer: "the brainhub | TECHNOLOGIES · Completed 25 August 2025",
      image: brainhubCert,
    },
  },
];

export const CERTIFICATIONS = [
  {
    id: "certed-ml-devops",
    title: "ML and DevOps Training",
    issuer: "CertEd Technologies",
    type: "Certificate of Completion · Issued 7 Sept 2026",
    period: "29 Jun 2026 – 12 Aug 2026",
    summary:
      "Successfully completed the 45-day ML and DevOps Training program conducted by CertEd Technologies. Built foundational familiarity with machine learning workflows and DevOps practices.",
    certificate: {
      title: "ML and DevOps Training",
      issuer: "CertEd Technologies · Issued 7 Sept 2026",
      image: certedCert,
    },
  },
  {
    id: "ducat-nlp-rag",
    title: "NLP and RAG — 1-Day Workshop",
    issuer: "DUCAT × PIET, Panipat",
    type: "Certificate of Completion",
    period: "15 Sep 2025",
    summary:
      "Completed a 1-day hands-on workshop on Natural Language Processing (NLP) and Retrieval-Augmented Generation (RAG) held at PIET, Panipat.",
    certificate: {
      title: "1-Day Workshop on NLP and RAG",
      issuer: "DUCAT × PIET, Panipat · 15 September 2025",
      image: ducatCert,
    },
  },
  {
    id: "codex-hackathon",
    title: "CodeX 2.0 Hackathon (Team Bytecare)",
    issuer: "Hackingly × PIET, Panipat",
    type: "36-Hour Hackathon · Certificate of Participation",
    period: "12 Aug 2025 – 13 Aug 2025",
    summary:
      "Participated with team Bytecare in CodeX 2.0 2025, a 36-hour hackathon organized by Hackingly in association with PIET, Panipat.",
    certificate: {
      title: "CodeX 2.0 2025 — 36-Hour Hackathon",
      issuer: "Hackingly × PIET, Panipat · 12–13 August 2025",
      image: codexCert,
    },
  },
  {
    id: "bharatxr-ar",
    title: "Augmented Reality Workshop (Snapchat AR Lenses)",
    issuer: "Bharat XR, Coding Ninjas & TechniC Club × PIET",
    type: "Certificate of Appreciation",
    period: "20 Feb 2025",
    summary:
      "Participated in creating Snapchat AR Lenses using Lens Studio at the Augmented Reality Workshop held at PIET, Panipat.",
    certificate: {
      title: "Augmented Reality Workshop — Snapchat AR Lenses",
      issuer: "Bharat XR, Coding Ninjas & TechniC Club × PIET · 20 Feb 2025",
      image: bharatXrCert,
    },
  },
  {
    id: "metaverse-ar-vr",
    title: "Metaverse (Augmented Reality and Virtual Reality) Development",
    issuer: "Volga Infosys Private Limited × PIET, Panipat",
    type: "45-Day Summer Training Program · Certificate of Completion",
    period: "3 Jul 2024 – 16 Aug 2024",
    summary:
      "Completed hands-on training in Augmented Reality, Virtual Reality, Unity, Metaverse Development, and Game Development at the PIET Panipat campus.",
    certificate: {
      title: "Metaverse (AR & VR) Development",
      issuer: "Volga Infosys Private Limited × PIET, Panipat · Jul–Aug 2024",
      image: metaverseCert,
      rotateDeg: -90,
    },
  },
];
