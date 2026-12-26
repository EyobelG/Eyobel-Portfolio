import { Project, Publication, Experience, Education, Certification, Photo } from "./types";

export const PHOTOS_DATA: Photo[] = [
  { id: "getty-villa", src: "/photos/getty-villa-gardens.jpg", caption: "The Getty Villa", location: "Los Angeles, CA" },
  { id: "painted-ladies", src: "/photos/painted-ladies-sf.jpg", caption: "Painted Ladies, Alamo Square", location: "San Francisco, CA" },
  { id: "golden-gate", src: "/photos/golden-gate-bridge.jpg", caption: "Golden Gate Bridge", location: "San Francisco, CA" },
  { id: "twin-peaks", src: "/photos/twin-peaks-sf-skyline.jpg", caption: "City skyline from Twin Peaks", location: "San Francisco, CA" },
  { id: "isgm-tapestry", src: "/photos/isabella-stewart-gardner-tapestry.jpg", caption: "Woven sculpture installation", location: "Isabella Stewart Gardner Museum, Boston" },
  { id: "miro-prints", src: "/photos/miro-prints-isgm.jpg", caption: "Miró print series", location: "Isabella Stewart Gardner Museum, Boston" },
  { id: "isgm-night-1", src: "/photos/isgm-courtyard-night-1.jpg", caption: "Courtyard at night", location: "Isabella Stewart Gardner Museum, Boston" },
  { id: "old-state-house", src: "/photos/old-state-house-boston.jpg", caption: "Old State House", location: "Boston, MA" },
  { id: "freedom-trail-clock", src: "/photos/freedom-trail-clock.jpg", caption: "Street clock on the Freedom Trail", location: "Boston, MA" },
  { id: "isgm-aerial", src: "/photos/isgm-courtyard-aerial.jpg", caption: "Courtyard from above", location: "Isabella Stewart Gardner Museum, Boston" },
  { id: "koi-pond", src: "/photos/koi-pond.jpg", caption: "Koi pond", location: "Boston, MA" },
  { id: "carved-elephants", src: "/photos/carved-elephants.jpg", caption: "Carved wooden elephants", location: "New York, NY" },
  { id: "face-masks", src: "/photos/face-masks-installation.jpg", caption: "Face mask installation", location: "Museum of Fine Arts, Boston" },
  { id: "hanging-sculptures", src: "/photos/hanging-sculptures.jpg", caption: "Hanging fiber sculptures", location: "Museum of Fine Arts, Boston" },
  { id: "faneuil-hall", src: "/photos/faneuil-hall-statue.jpg", caption: "Faneuil Hall", location: "Boston, MA" },
  { id: "palace-fine-arts", src: "/photos/palace-of-fine-arts.jpg", caption: "Palace of Fine Arts", location: "San Francisco, CA" },
  { id: "orange-ring", src: "/photos/orange-ring-sculpture.jpg", caption: "Ring sculpture", location: "New York, NY" },
  { id: "meditating-figure", src: "/photos/meditating-figure-sculpture.jpg", caption: "Meditating figure sculpture", location: "New York, NY" },
  { id: "quilt-exhibition", src: "/photos/quilt-exhibition.jpg", caption: "Quilt exhibition", location: "Boston, MA" },
  { id: "vessel", src: "/photos/vessel-hudson-yards.jpg", caption: "The Vessel", location: "Hudson Yards, New York, NY" },
  { id: "nyc-aerial", src: "/photos/nyc-aerial-rooftop.jpg", caption: "Manhattan skyline from a rooftop", location: "New York, NY" },
  { id: "boston-common-snow", src: "/photos/boston-common-snow.jpg", caption: "Boston Common in snow", location: "Boston, MA" },
  { id: "oculus", src: "/photos/oculus-wtc.jpg", caption: "The Oculus", location: "World Trade Center, New York, NY" },
  { id: "north-end", src: "/photos/north-end-brownstone.jpg", caption: "Brownstone corner building", location: "North End, Boston, MA" },
  { id: "matcha-dumbo", src: "/photos/matcha-latte-brooklyn-bridge.jpg", caption: "Matcha latte, Manhattan Bridge view", location: "DUMBO, Brooklyn, NY" },
  { id: "isgm-fashion", src: "/photos/isgm-fashion-exhibit.jpg", caption: "Fashion exhibit", location: "Isabella Stewart Gardner Museum, Boston" },
  { id: "disneyland-tomorrowland", src: "/photos/disneyland-tomorrowland-night.jpg", caption: "Tomorrowland at night", location: "Disneyland, Anaheim, CA" },
  { id: "disneyland-castle", src: "/photos/disneyland-sleeping-beauty-castle.jpg", caption: "Sleeping Beauty Castle", location: "Disneyland, Anaheim, CA" },
  { id: "hollywood-sign", src: "/photos/hollywood-sign.jpg", caption: "Hollywood Sign", location: "Los Angeles, CA" },
  { id: "hogsmeade", src: "/photos/harry-potter-hogsmeade-night.jpg", caption: "Hogsmeade at night", location: "Universal Studios, Los Angeles, CA" },
  { id: "dca-pier", src: "/photos/disney-california-adventure-pier.jpg", caption: "Pixar Pier", location: "Disney California Adventure, Anaheim, CA" },
  { id: "mirror-sculpture", src: "/photos/geodesic-mirror-sculpture.jpg", caption: "Geodesic mirror sculpture", location: "Los Angeles, CA" },
  { id: "joshua-tree-1", src: "/photos/joshua-tree-1.jpg", caption: "Joshua Tree", location: "Joshua Tree National Park, CA" },
  { id: "joshua-tree-2", src: "/photos/joshua-tree-2.jpg", caption: "Joshua Tree, desert floor", location: "Joshua Tree National Park, CA" },
  { id: "desert-botanical", src: "/photos/desert-botanical-garden.jpg", caption: "Desert botanical garden", location: "California" },
  { id: "still-life-flowers", src: "/photos/still-life-flowers-painting.jpg", caption: "Still life with flowers", location: "Isabella Stewart Gardner Museum, Boston" },
  { id: "van-gogh-irises", src: "/photos/van-gogh-irises.jpg", caption: "Van Gogh, Irises", location: "Los Angeles, CA" },
  { id: "roman-forum", src: "/photos/roman-forum-painting.jpg", caption: "Roman Forum painting", location: "Isabella Stewart Gardner Museum, Boston" },
  { id: "mythological-ceiling", src: "/photos/mythological-ceiling-painting.jpg", caption: "Mythological ceiling painting", location: "Isabella Stewart Gardner Museum, Boston" },
  { id: "orange-rooftop-house", src: "/photos/little-orange-house-rooftop.jpg", caption: "Rooftop gatehouse", location: "New York, NY" },
  { id: "bookstore-ceiling", src: "/photos/bookstore-ceiling-stacks.jpg", caption: "Bookstore with stacked ceiling shelves", location: "New York, NY" },
  { id: "griffith-sunset", src: "/photos/griffith-observatory-sunset.jpg", caption: "Griffith Observatory at sunset", location: "Los Angeles, CA" },
  { id: "lacma-urban-light", src: "/photos/lacma-urban-light.jpg", caption: "Urban Light installation", location: "LACMA, Los Angeles, CA" },
  { id: "ethiopian-food", src: "/photos/ethiopian-food-platter.jpg", caption: "Ethiopian food platter", location: "Los Angeles, CA" },
  { id: "baker-beach", src: "/photos/baker-beach-golden-gate.jpg", caption: "Baker Beach, Golden Gate view", location: "San Francisco, CA" },
  { id: "isgm-spring", src: "/photos/isgm-courtyard-spring.jpg", caption: "Courtyard in spring", location: "Isabella Stewart Gardner Museum, Boston" },
  { id: "brunch-waffle", src: "/photos/brunch-waffle-latte.jpg", caption: "Brunch, waffles and latte art", location: "Los Angeles, CA" },
  { id: "venice-beach-houses", src: "/photos/venice-beach-houses.jpg", caption: "Venice Beach houses", location: "Venice, Los Angeles, CA" },
  { id: "hollywood-sign-wide", src: "/photos/hollywood-sign-wide.jpg", caption: "Hollywood Sign, wide view", location: "Los Angeles, CA" },
  { id: "griffith-dome", src: "/photos/griffith-observatory-dome.jpg", caption: "Griffith Observatory dome", location: "Los Angeles, CA" },
  { id: "huntington-gardens-1", src: "/photos/huntington-gardens-1.jpg", caption: "The Huntington Gardens", location: "Pasadena, CA" },
  { id: "huntington-gardens-2", src: "/photos/huntington-gardens-2.jpg", caption: "The Huntington Gardens", location: "Pasadena, CA" },
  { id: "huntington-gardens-3", src: "/photos/huntington-gardens-3.jpg", caption: "The Huntington Gardens", location: "Pasadena, CA" },
  { id: "orlando-1", src: "/photos/orlando-1.jpg", caption: "Orlando", location: "Orlando, FL" },
  { id: "orlando-2", src: "/photos/orlando-2.jpg", caption: "Orlando", location: "Orlando, FL" },
  { id: "orlando-3", src: "/photos/orlando-3.jpg", caption: "Orlando", location: "Orlando, FL" },
  { id: "orlando-4", src: "/photos/orlando-4.jpg", caption: "Orlando", location: "Orlando, FL" },
  { id: "santa-monica-sunset", type: "video", src: "/videos/santa-monica-pier-sunset.mp4", caption: "Sunset at Santa Monica Pier", location: "Santa Monica, CA" },
  { id: "venice-skatepark", type: "video", src: "/videos/venice-beach-skatepark.mp4", caption: "Skatepark", location: "Venice Beach, Los Angeles, CA" },
  { id: "getty-center-aerial", type: "video", src: "/videos/getty-center-aerial.mp4", caption: "Aerial view", location: "The Getty Center, Los Angeles, CA" },
  { id: "aquarium-stingray", type: "video", src: "/videos/aquarium-stingray.mp4", caption: "Stingray", location: "Aquarium" }
];

export const EDUCATION_DATA: Education[] = [
  {
    institution: "Tufts University",
    location: "Medford, MA",
    degree: "Master's in Computer Science Candidate",
    period: "July 2025 – June 2027",
    website: "https://www.tufts.edu",
    details: [
      "Rigorous coursework in Systems Programming, Advanced Algorithms, Web Development, and Machine Learning.",
      "Current coursework (Fall 2026): Machine Learning, Cloud Computing, Programming Languages.",
      "Developing strong full-stack and low-level software expertise."
    ]
  },
  {
    institution: "CodePath",
    location: "Remote / National",
    degree: "Advanced Software Engineering Fellow",
    period: "May 2026 – September 2026",
    website: "https://www.codepath.org",
    details: [
      "Admitted to an intensive, highly selective algorithmic problem-solving program focused on complex data structures, algorithms, and technical evaluation methods.",
      "Engineered optimized software solutions weekly, analyzing runtime complexity benchmarks (Big O, space-time trade-offs).",
      "Completed the AI Engineering pathway (AI 201) with a 100% grade and honors; certificate conferred."
    ]
  },
  {
    institution: "University of Pennsylvania",
    location: "Philadelphia, PA",
    degree: "Independent School Teaching Residency (MS in Education Program)",
    period: "June 2022 – August 2024",
    website: "https://www.gse.upenn.edu",
    details: [
      "Completed rigorous pedagogy coursework alongside intensive mathematics teaching residency at NMH.",
      "Authored query project about grading for equity and student motivation."
    ]
  },
  {
    institution: "Williams College",
    location: "Williamstown, MA",
    degree: "Bachelor of Arts in Mathematics",
    period: "September 2017 – June 2022",
    website: "https://www.williams.edu",
    details: [
      "Dean's List: Fall 2020, Spring 2021, Fall 2021, Spring 2022.",
      "Completed advanced projects in Graph Theory, Linear Algebra, and Combinatorics.",
      "Participated actively in the prestigious SMALL REU program."
    ]
  },
  {
    institution: "Lideta Catholic Cathedral School",
    location: "Addis Ababa, Ethiopia",
    degree: "High School Diploma",
    period: "Graduated June 2016",
    website: "https://lidetacatholiccathedralschool.com",
    details: [
      "Valedictorian, Mathematics Achievement Award.",
      "Scored in the Top 10 National Exam scores in Ethiopia (2016)."
    ]
  }
];

export const PUBLICATIONS_DATA: Publication[] = [
  {
    id: "pub-1",
    title: "Uniform Scrambles on Graphs",
    authors: "Cenek, L., Ferguson, L., Gebre, E., Marcussen, C., Meintjes, J., Morrison, R., ... & Ramakrishna, S.",
    venue: "Australasian Journal of Combinatorics, 87(1)",
    year: 2023,
    link: "https://ajc.maths.uq.edu.au/pdf/87/ajc_v87_p129.pdf",
    doi: "ajc_v87_p129",
    description: "Explores the properties of 'scramble number' on graphs - a metric related to the graph's structural complexity - demonstrating uniform scrambles and proving lower bounds for complex networks."
  },
  {
    id: "pub-2",
    title: "Scramble number and tree-cut decompositions",
    authors: "Cenek, L., Ferguson, L., Gebre, E., et al.",
    venue: "The Art of Discrete and Applied Mathematics, 8(2)",
    year: 2025,
    doi: "10.26493/2590-9770.1792.fb4",
    description: "Establishes tight connections between tree-cut width decompositions and graph scramble numbers, offering computational insights into routing and game theory on finite graphs."
  },
  {
    id: "pub-3",
    title: "Bounds on higher graph gonality",
    authors: "Cenek, L., Ferguson, L., Gebre, E., Marcussen, C., Meintjes, J., Morrison, R., Ostermeyer, L., & Ramakrishna, S.",
    venue: "Australasian Journal of Combinatorics, 96(3)",
    year: 2026,
    doi: "ajc_v96_p395-411",
    arxiv: "2206.06907",
    link: "https://ajc.maths.uq.edu.au/pdf/96/ajc_v96_p395-411.pdf",
    description: "Proves new lower and upper bounds on the higher gonalities of finite graphs, generalizing first-gonality bounds involving independence number and scramble number, and shows that computing second gonality is NP-hard when restricted to multiplicity-free divisors."
  },
  {
    id: "pub-4",
    title: "The gonality of circulant graphs",
    authors: "Cenek, L., Ferguson, L., Gebre, E., Marcussen, C., Meintjes, J., Morrison, R., Ostermeyer, L., & Ramakrishna, S.",
    venue: "arXiv Preprint",
    year: 2025,
    arxiv: "2508.05761",
    link: "https://arxiv.org/abs/2508.05761",
    description: "Investigates chip-firing games and divisor theory on circulant graphs to determine their gonality, solving open conjectures about symmetric networks."
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: "proj-multimodal-affect",
    title: "Affect & Mental-Health Sensing",
    category: "Machine Learning",
    metricBadge: "0.987 AUROC · ECE 0.020",
    tags: ["Multimodal ML", "Gemini Live API", "Calibration (ECE)", "Zero-Leakage CV"],
    description:
      "Built and deployed a leakage-free multimodal affect and mental-health sensing research platform combining text (DeBERTa-v3 / TF-IDF) and audio (wav2vec2 / Whisper) encoders via XGBoost late fusion and a JointFusionMLP, paired with a live Gemini Live voice-and-tone WebSocket studio.",
    details: [
      "Enforces speaker-disjoint StratifiedGroupKFold / GroupKFold splits with explicit train/validation overlap assertions (assert_no_group_leakage) alongside Macro-F1, OvR AUROC, and Expected Calibration Error (ECE) evaluation.",
      "Trained and post-hoc temperature-calibrated a dair-ai/emotion model (16,000 train / 2,000 val), achieving 86.6% accuracy, 0.819 Macro-F1, and 0.987 OvR AUROC while reducing ECE by 10x (0.207 to 0.020).",
      "Integrated the Gemini Live API (gemini-2.5-flash-native-audio-latest) over FastAPI WebSockets for multi-turn voice-and-tone sessions with real-time 16kHz PCM prosody telemetry (RMS dB, energy variance, ZCR) and modality-disagreement gating.",
      "Includes a longitudinal personal baseline tracker (within-person z-score, zero raw audio stored), a 6x6 validation confusion matrix heatmap, and an interactive CV ablation runner."
    ],
    tech: ["Python", "PyTorch", "Hugging Face Transformers", "XGBoost", "scikit-learn", "FastAPI", "WebSockets", "Gemini Live API"],
    github: "https://github.com/EyobelG/multimodal-affect-sensing",
    liveUrl: "https://multimodal-affect-sensing.onrender.com/",
    image: "/projects/multimodal-affect-logo.png",
    impact: "Pairs strict speaker-disjoint validation and 10x ECE calibration improvement with a live voice-and-tone research interface for non-diagnostic affect benchmarking."
  },
  {
    id: "proj-paperwork-navigator",
    title: "Paperwork Navigator",
    category: "Web Apps",
    metricBadge: "HACKATHON BUILD · #BUILDHYBRIDAI 2026",
    tags: ["Firebase AI Logic", "Hybrid Inference", "Okapi BM25 RAG", "Multi-Platform"],
    description: "Built for Google & Firebase's #BuildHybridAI 2026. A privacy-first Web and iOS app that decodes high-stakes documents (medical bills, IRS, USCIS, and eviction notices) by routing sensitive OCR and local Okapi BM25 RAG retrieval on-device via Gemini Nano and Apple Foundation Models, using local PII scrubbing before cloud fallback.",
    details: [
      "Dual-platform on-device triage (PREFER_ON_DEVICE): Web runs Gemini Nano locally via Firebase AI Logic with client-side PDF parsing (pdfjs-dist); native SwiftUI iOS runs Apple Foundation Models (SystemLanguageModel.default / @Generable streaming) with PDFKit and on-device Vision OCR, falling back to gemini-3.5-flash-lite only when local inference is unavailable.",
      "Grounds every result in a from-scratch, 100% on-device Okapi BM25 RAG engine indexing 12 government-sourced regulatory corpora (CMS HCPCS, USCIS Policy Manual, FDCPA/CFPB, HUD/Fair Housing, state eviction statutes, IRS, DOL, HHS, Title IV CFR, FLSA) across 11 document types, cutting latency and API cost with zero network calls for retrieval.",
      "Zero-collection privacy boundary: an on-device PII scrubber (PiiScrubber.swift, Web JS scrubber, and iOS OCR ID-region redaction) masks SSNs, EINs, emails, phones, and account/case IDs locally before any Firestore write or Remote-Config-gated ONLY_IN_CLOUD letter drafting.",
      "Adds a self-critique verification pass on drafted response letters, an OCR correction-review step before decoding, confidence-flagged red flags, and cross-document diffing across saved history entries.",
      "Ships 10-language summary and voice translation (AVSpeechSynthesizer on iOS, Web Speech API on Web), 1-click .ics / Google / Outlook deadline export, and live hybrid telemetry protected by Firebase Anonymous Auth and App Check."
    ],
    tech: ["Firebase AI Logic", "Gemini Nano", "Apple Foundation Models", "Okapi BM25 RAG", "SwiftUI", "Vision OCR", "PDF.js", "Vite", "Firestore", "Firebase Auth", "App Check", "Remote Config"],
    github: "https://github.com/EyobelG/paperwork-navigator",
    liveUrl: "https://paperwork-navigator-hack.web.app",
    impact: "Keeps raw high-stakes documents, OCR, and 12-corpus Okapi BM25 retrieval strictly on-device, reducing latency and API cost while ensuring cloud models only see PII-scrubbed context.",
    image: "/projects/paperwork-navigator-logo.png",
    gallery: [
      {
        src: "/projects/paperwork-navigator-ios-garnishment.jpg",
        caption: "iOS decode of a wage garnishment notice: hybrid telemetry, on-device RAG citations (cfpb-garn-001, dol-garn-001), calendar deadline export, 10-language audio, and local PII redaction toggle."
      },
      {
        src: "/projects/paperwork-navigator-ios-snap.jpg",
        caption: "iOS decode of a SNAP/benefits notice: urgent triage, grounded CFR citations (cfr-snap-001..003), deadline extraction, and full plain-English breakdown."
      }
    ]
  },
  {
    id: "proj-cs135",
    title: "Reading-Level Difficulty Classification",
    category: "Machine Learning",
    tags: ["Machine Learning", "NLP", "Python", "Transformers", "DeBERTa", "PyTorch"],
    description: "Built an advanced text-classification machine learning pipeline to assess reading difficulty (lower-level vs. upper-level) across thousands of Project Gutenberg passages.",
    details: [
      "Developed Problem 1 using Bag-of-Words (CountVectorizer) and Logistic Regression with L2 regularization (C=0.01), identifying and mitigating cross-validation data leakage from author repetition via author-grouped splits (5-fold CV).",
      "For Problem 2, fine-tuned deberta-v3-large end-to-end on Tufts HPC GPU nodes with 10-fold author-grouped CV (learning rate 4×10^-6), achieving a 0.792 CV AUROC and test AUROC of 0.7726.",
      "Ranked in the top 3 of the entire class on the Gradescope leaderboard."
    ],
    tech: ["Python", "scikit-learn", "Hugging Face Transformers", "DeBERTa", "PyTorch", "Tufts HPC"],
    metricBadge: "Top 3 · 0.7726 AUROC",
    impact: "Ranked in the top 3 of the entire class on the Gradescope leaderboard with a 0.7726 test AUROC using a fine-tuned DeBERTa model and robust author-grouped cross-validation."
  },
  {
    id: "proj-cs135-b",
    title: "Skin Lesion Malignancy Classification",
    category: "Machine Learning",
    tags: ["Machine Learning", "Computer Vision", "PyTorch", "Deep Learning", "XGBoost", "Random Forest"],
    description: "Built a multimodal binary classifier (malignant/precancerous vs. benign skin lesions) over the PAD-UFES-20 smartphone image and clinical dataset (1,515 training / 380 test instances; 256×256 RGB images plus 8 clinical features, patient-disjoint splits).",
    details: [
      "Problem 1: Engineered 8 color and shape lesion features combined with clinical metadata and tuned a patient-grouped Random Forest (max_depth=8), achieving 0.920 test AUROC (0.836 balanced accuracy, 0.911 F1).",
      "Problem 2: Built a 19-member multimodal ensemble combining 17 end-to-end fine-tuned CNN/ViT backbones under the 10M-parameter cap (including EdgeNeXt-Small, EfficientViT-B1, ConvNeXt-Pico, DenseNet-121, RepVGG, LeViT-128, and EVA02-Tiny with metadata fusion heads), a 5-model sub-ensemble, and XGBoost.",
      "Trained with 5-fold patient-grouped, label-and-age-stratified CV (StratifiedGroupKFold), multi-seed averaging, and test-time augmentation, then optimized per-age-group blend weights via Dirichlet sampling and coordinate-wise hill-climbing.",
      "Achieved 0.9913 test AUROC (0.9358 balanced accuracy, 0.9636 F1; 0.9885 pooled OOF min-group AUROC) — ranking in the top 3 of the entire class on the Gradescope leaderboard (scored as the minimum AUROC across Young, Adult, and Senior age groups)."
    ],
    tech: ["Python", "PyTorch", "timm", "XGBoost", "Random Forest", "scikit-learn", "Computer Vision"],
    metricBadge: "Top 3 · 0.9913 AUROC",
    impact: "Ranked in the top 3 of the entire class on the Gradescope leaderboard with a 0.9913 test AUROC (0.9358 balanced accuracy, 0.9636 F1) while guarding against age-skewed performance across Young, Adult, and Senior subgroups."
  },
  {
    id: "proj-quantfolio",
    title: "QuantFolio: Portfolio Analytics Platform",
    category: "Web Apps",
    tags: ["Quantitative Finance", "Full-Stack", "Data Visualization"],
    description: "Built and deployed a full-stack quantitative finance platform that analyzes portfolio risk, optimizes allocations, validates them out-of-sample, and paper-trades the winning strategy live through Alpaca.",
    details: [
      "Computes risk-adjusted performance metrics from live market data - Sharpe and Sortino ratios, maximum drawdown, 95% Value at Risk and Conditional VaR, plus beta and Jensen's alpha measured against the S&P 500.",
      "Solves mean-variance and Black-Litterman equilibrium optimization to trace the efficient frontier, identifying the max-Sharpe and minimum-volatility allocations and plotting the user's own portfolio against the curve.",
      "Walk-forward backtests six allocation rules - max-Sharpe, risk parity, hierarchical risk parity, and equal-weight among them - with transaction costs, refitting at each rebalance on only the data available at the time to measure genuine out-of-sample performance instead of an in-sample curve fit.",
      "Adds statistical rigor with deflated and probabilistic Sharpe ratios, stationary-bootstrap confidence intervals, and a GARCH(1,1) volatility model fit by maximum likelihood, implemented from the underlying math rather than pulled from a library.",
      "Closes the loop from analysis to execution: a live Alpaca paper-trading integration auto-selects whichever strategy currently backtests best out-of-sample, diffs it against real account positions, and places the rebalancing orders on user confirmation.",
      "Designed the API so slower upstream metadata calls degrade gracefully rather than failing the analysis, and cached price downloads to stay within provider rate limits."
    ],
    tech: ["Python", "FastAPI", "React", "TypeScript", "PyPortfolioOpt", "pandas", "NumPy", "Recharts", "Alpaca API", "Docker", "Render"],
    github: "https://github.com/EyobelG/quant-portfolio-analytics",
    liveUrl: "https://quant-portfolio-web.onrender.com",
    impact: "Turns portfolio analysis into a tradeable decision - showing not just where a real portfolio sits versus the efficient frontier, but which allocation actually holds up out-of-sample, then executing it live in a paper account."
  },
  {
    id: "proj-scoop-site",
    title: "SCOOP: Open Carbon Accounting (in progress)",
    category: "Web Apps",
    tags: ["Data Visualization", "Front-End", "Standards"],
    description: "Designed and built the public site for SCOOP (Sustainable Carbon Options with Open Protocols), the Tufts Auster Center's open carbon-accounting platform and reference implementation for the IEEE P7802 MMRV standard.",
    details: [
      "Translates the project's core data model - carbon as time-stamped, source-attributed `carbon_event` records carrying an explicit measurement maturity level - into an interactive explanation aimed at engineers and standards reviewers.",
      "Built an annotated walkthrough of a single carbon event, tracing it from a ~6-second power read through integration to kWh, grid-factor attribution, and the ledger entry that records method and coverage.",
      "Built a scenario timeline contrasting estimated versus measured-and-settled carbon, labeled so projected years read as scenarios rather than measurements.",
      "Visualized the measured record from metered lab-server data, with each point representing one settled accounting period.",
      "Honors `prefers-reduced-motion`, disabling the ambient animation throughout for motion-sensitive visitors."
    ],
    tech: ["TypeScript", "React", "Data Visualization", "CSS Animation", "Vercel"],
    liveUrl: "https://website-jade-eta-97.vercel.app/",
    metricBadge: "IEEE P7802 · Live",
    impact: "Front-end work on an active research project: gives the IEEE P7802 working group a public explanation of the SCOOP core model. The standard and platform are the working group's."
  },
  {
    id: "proj-inbound",
    title: "Inbound: Geospatial Location Discovery",
    category: "Web Apps",
    tags: ["Full-Stack", "PostgreSQL", "PostGIS", "Row-Level Security"],
    description: "Built a full-stack Next.js 15 (App Router, React 19) location discovery platform backed by Cloud SQL for PostgreSQL with PostGIS, MapLibre GL, and Firebase Auth.",
    details: [
      "Designed an 11-table relational schema secured by 22 row-level-security policies enforced via a withUser() transaction helper, with 21 indexes (including GiST spatial indexes), 6 Postgres enums, and versioned SQL migrations.",
      "Integrates Firebase Auth for identity and MapLibre GL with OpenFreeMap for low-latency tile rendering."
    ],
    tech: ["Next.js 15", "React 19", "PostgreSQL", "PostGIS", "Firebase Auth", "MapLibre GL"],
    metricBadge: "11 Tables · 22 RLS",
    impact: "Enforces authorization at the database boundary via 22 RLS policies so no application-route omission can leak user rows."
  },
  {
    id: "proj-shardpilot",
    title: "ShardPilot: Predictive Database Infrastructure",
    category: "Systems",
    metricBadge: "9x less migration volume · 0 false positives",
    tags: ["Distributed Systems", "Go", "gRPC", "PostgreSQL", "Chaos Testing", "ML Forecasting"],
    description:
      "Built a distributed database platform combining a Go query router and live shard-migration coordinator, resource-capped PostgreSQL 16 shards, a Python/gRPC predictive sharding (PAS) ML engine, and a Next.js control console.",
    details: [
      "Implemented a zero-downtime live migration state machine (PLANNED -> BACKFILL -> DUAL_WRITE -> VERIFY -> CUTOVER -> CLEANUP) guarded by monotonic fencing tokens and advisory leases, so a stalled coordinator that resumes after a lease timeout can't commit a stale cutover.",
      "Verified zero lost writes under target-shard crash mid-backfill, injected network latency during dual-write, and coordinator-restart-mid-cutover, via a dedicated Go chaos test suite (chaos/chaos_test.go).",
      "Built a Python cost-aware placement optimizer (Objective = LoadImbalance(predicted) + lambda * MigrationCost) with hysteresis and per-range cooldowns, benchmarked against Static, Consistent-Hash, and Reactive-threshold baselines plus an Oracle hindsight-optimal upper bound for regret measurement.",
      "PAS cuts migration volume 9x versus Reactive rebalancing (2.0 MB vs. 18.0 MB) with 0 false-positive migrations, at p99 tail latency within 2.6% of Reactive, measured under Zipfian + flash-crowd synthetic workloads against real cgroup-capped Postgres containers.",
      "Wired a Next.js control console directly to the router's live /api/* endpoints (topology, health, migrations) so triggering a migration in the UI runs the real state machine against the real routing table, not a mock."
    ],
    tech: ["Go", "Python", "gRPC", "Protocol Buffers", "PostgreSQL 16", "Next.js", "TypeScript", "Prometheus", "Docker Compose"],
    github: "https://github.com/EyobelG/shardpilot",
    impact: "Zero lost writes under chaos testing (shard crash, injected latency, coordinator restart mid-cutover) via fencing-token dual-write; ML-driven rebalancing cuts migration volume 9x vs. a reactive threshold baseline with 0 false positives."
  },
  {
    id: "proj-raft",
    title: "Project Raft",
    category: "Systems",
    tags: ["Distributed Systems", "Go", "Consensus", "Interactive Demo"],
    description: "Pair project: a fault-tolerant Raft distributed consensus implementation in Go with BoltDB persistence, hash-chain state replication, and live network partition simulation.",
    details: [
      "Cluster sandbox simulates leader election, log replication, and network partitions in real time.",
      "Architecture explorer walks through the Go implementation's design decisions.",
      "Built for CS 118 Distributed Systems."
    ],
    tech: ["Go", "BoltDB", "Raft", "Distributed Systems"],
    liveUrl: "/raft.html",
    impact: "Lets a visitor run leader elections and network partitions themselves instead of reading about them."
  },
  {
    id: "proj-1",
    title: "Universal Machine (UM)",
    category: "Systems",
    tags: ["Systems Programming", "C", "Virtualization"],
    description: "Architected a custom 32-bit virtual machine in C capable of loading, parsing, and executing complex software binaries.",
    details: [
      "Designed and implemented a custom instruction set featuring 14 distinct micro-operations (bitwise, arithmetic, segmented loading, I/O registers).",
      "Built a custom segmented memory management system with zero-leak tracking.",
      "Engineered direct support for executing assembly-like compiled binaries."
    ],
    tech: ["C", "GCC", "Valgrind", "GDB", "Systems Architecture"],
    impact: "Able to run complex operating-system-like binaries in a sandboxed, virtualized environment."
  },
  {
    id: "proj-2",
    title: "Profiling & Performance Tuning",
    category: "Systems",
    tags: ["C", "Valgrind", "Optimization"],
    description: "Executed aggressive performance tuning of the Universal Machine to eliminate execution bottlenecks.",
    details: [
      "Identified and isolated performance hotspots via Valgrind, Callgrind, and KCachegrind profiling tools.",
      "Replaced high-overhead memory abstractions with highly optimized contiguous arrays and bitwise micro-operations.",
      "Achieved an astronomical 3348.28% execution speedup from the baseline virtual machine implementation."
    ],
    tech: ["C", "Valgrind", "Callgrind", "KCachegrind", "Performance Profiling", "Low-Level Optimization"],
    impact: "Turned a slow, simulation-based emulator into a production-grade, highly performant systems executor."
  },
  {
    id: "proj-3",
    title: "Arith: Low-Loss Image Compressor",
    category: "Systems",
    tags: ["Signal Processing", "C", "Algorithms"],
    description: "Implemented a full JPEG-style image compressor/decompressor in C using advanced mathematical transformations.",
    details: [
      "Applied Discrete Cosine Transform (DCT) and quantization matrices to translate spatial image pixels into the frequency domain.",
      "Engineered chroma subsampling and aggressive bitpacking to shrink images down to a strict 3:1 compression ratio.",
      "Outperformed standard reference implementations by maintaining high visual fidelity with < 2% total image quality loss."
    ],
    tech: ["C", "Discrete Cosine Transform (DCT)", "Bitpacking", "Color Space Transformation", "Algorithms"],
    impact: "Achieved powerful reduction in memory storage requirements while strictly preserving perceptual image quality."
  },
  {
    id: "proj-4",
    title: "Skillswap",
    category: "Web Apps",
    tags: ["Full Stack", "React", "Node.js", "MongoDB"],
    description: "Engineered a peer-to-peer knowledge exchange web platform enabling community skill-sharing.",
    details: [
      "Designed an intuitive, responsive frontend using React to handle real-time session discovery, listings, and tutor bookings.",
      "Built a secure backend API in Node.js/Express, utilizing MongoDB for flexible user profile and transaction logging.",
      "Implemented JWT authentication and state-driven scheduling tools."
    ],
    tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "JWT Auth"],
    impact: "Connected community learners, facilitating over 100+ peer tutoring hours with decentralized coordination."
  },
  {
    id: "proj-5",
    coursework: true,
    title: "files4pix: Binary File Recovery",
    category: "Systems",
    tags: ["Data Recovery", "C", "Bit Manipulation"],
    description: "Engineered a raw forensic data recovery tool to reconstruct corrupted image files from low-level storage drives.",
    details: [
      "Analyzed raw binary headers and byte markers to isolate starts and ends of JPG/PNG payloads.",
      "Used bit manipulation to repair broken headers and byte boundaries.",
      "Restored unreadable pixel arrays back into fully renderable images."
    ],
    tech: ["C", "Hex Editing", "Bitwise Operators", "File System Forensics"],
    impact: "Successfully recovered high-value photos from damaged SD cards with zero reference cataloging."
  },
  {
    id: "proj-6",
    coursework: true,
    title: "Locality: Cache-Optimized Image Processor",
    category: "Systems",
    tags: ["C", "Computer Architecture", "Hardware Cache"],
    description: "Optimized image processing routines by maximizing spatial and temporal CPU cache hits.",
    details: [
      "Analyzed row-major vs. column-major memory layouts to design cache-friendly pixel iteration algorithms.",
      "Significantly reduced execution latency and memory stalls during large-scale image transformations (rotations, blurs).",
      "Maximized L1/L2 cache hit-rates through blocking and tiling optimizations."
    ],
    tech: ["C", "Valgrind Cachegrind", "Cache Optimization", "Systems Programming"],
    impact: "Achieved a 4x reduction in run latency on 4K image transformations compared to unoptimized loops."
  },
  {
    id: "proj-7",
    coursework: true,
    title: "UMASM: Macro Assembly & RPN Calculator",
    category: "Systems",
    tags: ["Assembly", "Compilers", "Virtual Machines"],
    description: "Authored a stack-based RPN Calculator and recursive factorial calculator using a custom macro assembly language.",
    details: [
      "Leveraged a custom macro assembly designed specifically for the Universal Machine architecture.",
      "Built low-level stack abstractions, division handlers, and recursive function call frames entirely in machine code.",
      "Implemented a fully robust input parser to execute commands interactively."
    ],
    tech: ["UM Assembly", "Assemblers", "RPN Logic", "Recursion", "Software Design"],
    impact: "Demonstrated full Turing-completeness of the custom 32-bit VM with modular assembly software packages."
  },
  {
    id: "proj-8",
    coursework: true,
    title: "Metro Transit Simulator",
    category: "Theory/Math",
    tags: ["Data Structures", "C++", "Simulation"],
    description: "Built a transit system flow simulator utilizing classical computer science data structures.",
    details: [
      "Engineered abstract Queues and circular Doubly Linked Lists to schedule train arrivals and dispatch passenger flows.",
      "Implemented interactive command-line controls to monitor congestion metrics in real-time.",
      "Simulated passenger behaviors under unexpected train delays to optimize dispatch cycles."
    ],
    tech: ["C++", "Queues", "Linked Lists", "Event-Driven Simulation", "Algorithms"],
    impact: "Allowed transit planners to identify structural bottleneck stations in municipal train networks."
  },
  {
    id: "proj-9",
    coursework: true,
    title: "Binary Bomb Reverse Engineering",
    category: "Systems",
    tags: ["Security", "Reverse Engineering", "Assembly"],
    description: "De-fused a layered virtual security bomb by reverse engineering raw executable binaries.",
    details: [
      "Disassembled compiled machine code using GDB and objdump to analyze control-flow trees.",
      "Uncovered complex nested conditions, password comparisons, recursive mathematical structures, and pointer offsets.",
      "Safely bypassed anti-tamper phases without triggering the explosive routines."
    ],
    tech: ["GDB", "x86/64 Assembly", "Objdump", "Security Analysis", "Binary Exploitation"],
    impact: "Developed a deep understanding of assembly control flow, memory buffers, and program security auditing."
  },
  {
    id: "proj-10",
    coursework: true,
    title: "Typewriter: Back-end Text Editor Engine",
    category: "Systems",
    tags: ["Data Structures", "C++", "Low-Level Design"],
    description: "Developed the low-overhead mechanical back-end for a text editing application.",
    details: [
      "Implemented a Doubly Linked List to handle character additions, deletions, and cursor jumps with O(1) complexity.",
      "Designed stable line wrapping and paragraph alignment handlers.",
      "Guaranteed memory leaks were fully avoided using smart pointers and explicit destructors."
    ],
    tech: ["C++", "Memory Management", "Doubly Linked List", "API Design"],
    impact: "Provides clean, lightning-fast keystroke responsiveness even when manipulating extremely large documents."
  },
  {
    id: "proj-11",
    title: "PlayDate",
    category: "Web Apps",
    tags: ["iOS", "SwiftUI", "Firebase", "AI-Assisted Dev"],
    description: "A native iOS dating app built with Claude - two matched users must play a real-time mini-game together in a shared 'Game Arena' before chat unlocks, replacing swiping with cooperative play.",
    details: [
      "Architected persistence behind a single PlayDatesBackend protocol with swappable in-memory mock and Firebase (Firestore/Auth/Storage) implementations, so the app builds and runs fully featured with zero Firebase SDK installed.",
      "Built a real-time 1v1 Game Arena spanning a dozen+ mini-games (Chess Duel, Vibe Mapping, Harmonic Match, Tarot Connection, Neon Stack 3D, trivia, and more), each gating chat unlock behind a server-enforced compatibility-score threshold.",
      "Implemented full messaging with photo, GIF, audio, video, and location attachments, plus live voice/video calling.",
      "Maintained a disciplined AI-assisted engineering workflow: syntax-check/build/test shell scripts, XCTest unit and UI smoke suites, and a pack of role-specific agent prompts (build, test, regression-triage, quality-gate) for working with Claude Code.",
      "327 Swift files across 30+ XCTest suites, with dedicated coverage on safety-critical paths: age verification/age gating, content moderation, photo/face verification, secure reporting, and location-sharing privacy. GitHub Actions CI/CD on every push."
    ],
    tech: ["Swift", "SwiftUI", "Firebase (Firestore/Auth/Storage)", "XCTest", "MVVM", "CI/CD"],
    impact: "A fully-featured, testable iOS dating app where compatibility is measured through shared play instead of profile scrolling - architected for AI-assisted development from day one.",
    image: "/projects/playdate-matches.png"
  },
  {
    id: "proj-12",
    title: "ContextLens: Python Tests",
    category: "Systems",
    tags: ["VS Code Extension", "LLM", "RAG", "TypeScript", "Published"],
    description: "A published VS Code extension that generates Python unit tests with an LLM and verifies them by actually executing them in a sandbox, auto-repairing failures instead of trusting generated code blindly.",
    details: [
      "Built a closed-loop generate-and-verify pipeline: an LLM writes unittest tests, a sandboxed subprocess runs python3 -m unittest against them, and failures are fed back into the next model attempt (up to a configurable retry count) rather than surfacing broken tests.",
      "Designed a lightweight, embeddings-free RAG retrieval engine from scratch - per-function/class chunking with stopword-filtered term-frequency scoring - that supplies relevant codebase context for both test generation and a second AI review pass flagging bugs, duplicate logic, and convention drift.",
      "Implemented multi-provider LLM routing (OpenAI-compatible, Anthropic, Google Gemini) with automatic provider detection, environment-variable credential fallback, and an explicit override setting for non-standard API key formats.",
      "Extended static analysis to detect Python class methods and nested functions (not just free functions) by walking the document for enclosing class/function context, with bracket-aware parameter parsing.",
      "Shipped it for real: unit test suite (Node's built-in test runner), MIT license, custom icon, and a published listing on the VS Code Marketplace."
    ],
    tech: ["TypeScript", "VS Code Extension API", "esbuild", "Node.js", "OpenAI/Anthropic/Gemini APIs"],
    impact: "Live on the VS Code Marketplace - install it, generate tests on a real Python function, and watch it verify them in a sandbox before you see them.",
    github: "https://github.com/EyobelG/ContextLens",
    marketplace: "https://marketplace.visualstudio.com/items?itemName=eyobelg.context-lens-python"
  },
  {
    id: "proj-13",
    title: "Receipt Scanner: OCR Data Extractor",
    category: "Systems",
    tags: ["Computer Vision", "OCR", "Python"],
    description: "Built a receipt-scanning pipeline that corrects skewed photos with computer-vision perspective transforms, then OCRs and parses out vendor, date, total, and tax.",
    details: [
      "Detected receipt edges and contours and applied a four-point perspective transform (OpenCV, imutils) to de-skew photographed receipts.",
      "Converted receipts to high-contrast binary images with local adaptive thresholding (scikit-image) to sharpen text for OCR.",
      "Ran images through Tesseract OCR (pytesseract), experimenting with page-segmentation modes to fit the noisy receipt-photo domain.",
      "Parsed vendor, date, total, and tax from raw OCR output with regex, handling inconsistent date/currency formats and common OCR errors."
    ],
    tech: ["Python", "OpenCV", "imutils", "scikit-image", "Tesseract OCR", "pytesseract", "Regex"],
    github: "https://github.com/EyobelG/receipt_scanner_project",
    impact: "Turns a photo of a paper receipt into structured, queryable data without manual entry."
  },
  {
    id: "proj-14",
    title: "WhatsUp: gRPC Chat Service",
    category: "Systems",
    tags: ["Go", "gRPC", "Protocol Buffers", "Distributed Systems"],
    description: "A client/server chat application built on gRPC and Protocol Buffers in Go, with token-based auth enforced by a server-side interceptor and a central mail-exchange model for message delivery.",
    details: [
      "Authored the .proto service definition \u2014 ChatMessage/ChatMessages/UserList/AuthToken message types and the Connect, Send, Fetch, List, and Disconnect RPCs \u2014 and generated the Go stubs via protoc with protoc-gen-go and protoc-gen-go-grpc.",
      "Implemented token-based authentication: the client registers once, receives a connection token, and attaches it as outgoing gRPC metadata on every subsequent call, which a unary server interceptor validates and maps back to a username before dispatching to a handler.",
      "Built the server-side exchange handlers around per-user inbox queues, with batch size controlled by the server rather than the client, and purge-on-disconnect semantics that also invalidate the caller\u2019s auth token.",
      "Implemented the client-side RPC calls behind an interactive CLI (send to user, fetch new messages, list active users, quit) and verified delivery end to end by running concurrent clients against a local server.",
      "Modernized the toolchain, resolving a generated-stub/runtime version mismatch by upgrading the grpc-go and protobuf dependencies to match the code emitted by the current plugins."
    ],
    tech: ["Go", "gRPC", "Protocol Buffers", "protoc", "Unary Interceptors", "gRPC Metadata"],
    impact: "An end-to-end look at how RPC services actually authenticate and route traffic \u2014 schema-first APIs, generated stubs, and interceptor-enforced auth rather than hand-rolled HTTP handlers."
  },
  {
    id: "proj-15",
    title: "CoRead: Shared Reading Rooms",
    category: "Web Apps",
    tags: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Row-Level Security"],
    description: "A browser-based reading platform where small groups read the same book together, with shared progress and notes that unlock only as each reader reaches them.",
    details: [
      "Parses DRM-free EPUBs entirely in the browser, with ZIP-bomb and path-traversal limits, sanitized XHTML, and character-offset annotation anchors that survive window resizing.",
      "Reading rooms add invite links, shared progress, and spoiler-gated notes, with privacy enforced by Postgres row-level security rather than only in the UI.",
      "Plan limits (rooms per user, participants per room) are enforced in database triggers with race-safe locking, returning a specific error code the app turns into an upgrade prompt.",
      "Email magic-link sign-in via Brevo SMTP; statically exported and deployed on Vercel."
    ],
    tech: ["Next.js 15", "React", "TypeScript", "Supabase", "PostgreSQL", "Row-Level Security", "Tailwind CSS", "Vitest"],
    impact: "Shows how to keep multi-user privacy in the database itself: the server never sends a note a reader hasn't reached, so nothing can leak through the browser.",
    liveUrl: "https://coread-beta.vercel.app",
    github: "https://github.com/EyobelG/coread"
  },
  {
    id: "proj-16",
    title: "The Unofficial Guide: RAG System",
    category: "Machine Learning",
    tags: ["RAG", "Retrieval", "Python", "CodePath AI 201"],
    description: "A retrieval-augmented generation system over a 14-guide travel corpus, built for CodePath's AI Engineering (AI 201) coursework. Answers questions a guide covers by retrieving the right section and citing the file; says so instead of guessing on anything outside the corpus.",
    details: [
      "Chunks documents on their own markdown headers rather than a fixed-size window, so each chunk is a complete section instead of a mid-thought slice; the 800-char/120-char size and overlap settings only engage as a fallback for oversized sections.",
      "Validated the 0.6 relevance cutoff against five in-corpus and five out-of-scope test questions - worst in-corpus distance 0.452, best out-of-scope 0.754, a clean gap with the cutoff sitting in the middle.",
      "Diagnosed retrieval misses by pipeline stage and iterated with hybrid search and top-k tuning, measuring each change against a before/after run log."
    ],
    tech: ["Python", "RAG", "Vector Retrieval", "Markdown-aware Chunking"],
    github: "https://github.com/EyobelG/ai201-project1-unofficial-guide-starter-v2026",
    impact: "A from-scratch look at why chunking strategy, not model choice, is usually what breaks a RAG system's retrieval."
  },
  {
    id: "proj-17",
    title: "FitFindr: Natural-Language Clothing Search",
    category: "Machine Learning",
    tags: ["LLM Agents", "Tool Use", "MCP", "Python", "CodePath AI 201"],
    description: "An LLM agent with a custom tool suite that turns a plain-language query like \"vintage graphic tee under $30\" into a matched secondhand listing, styled against the user's own wardrobe. Built for CodePath's AI Engineering (AI 201) coursework.",
    details: [
      "search_listings parses size and price out of the query and filters a 40-item dataset with token-exact size matching - avoiding substring bugs like \"S\" matching \"US 9\" - then ranks survivors by title/tag-weighted keyword overlap.",
      "suggest_outfit and create_fit_card style the best match against the user's wardrobe and write a postable caption; compare_prices was added as a fourth tool and later migrated onto MCP.",
      "Added a looser-retry path that drops a constraint and tells the user which one when a search returns zero matches, rather than failing silently; measured the effect with before/after run logs."
    ],
    tech: ["Python", "LLM Agents", "Tool Calling", "MCP"],
    github: "https://github.com/EyobelG/ai201-project2-fitfindr-starter-v2026",
    impact: "Shows an agent degrading gracefully - naming which constraint to loosen - instead of returning nothing or hallucinating a match."
  },
  {
    id: "proj-18",
    title: "TakeMeter: r/stocks Take Classifier",
    category: "Machine Learning",
    tags: ["Fine-tuning", "DistilBERT", "Text Classification", "CodePath AI 201"],
    description: "A fine-tuned text classifier that sorts r/stocks posts into analysis, hot_take, or reaction - so a reader can tell an argument from a feeling before weighting it. Built for CodePath's AI Engineering (AI 201) coursework.",
    details: [
      "Collected and hand-labeled 220 r/stocks posts against a written taxonomy and a consistent decision rule (“delete the number and reread - if the claim survives unchanged, it's a hot_take”), spanning ten months to avoid skewing toward one week's market mood.",
      "Fine-tuned distilbert-base-uncased (3 epochs, lr 2e-5, batch size 16, stratified 70/15/15 split) on Apple Silicon GPU (mps).",
      "Measured baseline-vs-trained performance with a confusion matrix and per-label error write-up, then added a confidence check and a second measured improvement as stretch features."
    ],
    tech: ["Python", "PyTorch", "Hugging Face Transformers", "DistilBERT"],
    github: "https://github.com/EyobelG/ai201-project3-takemeter-starter-v2026",
    impact: "An end-to-end fine-tuning loop on a small, self-labeled dataset - from taxonomy design through confusion-matrix diagnosis to a measured second improvement."
  },
  {
    id: "proj-19",
    title: "Provenance Guard: AI-Text Detection Service",
    category: "Machine Learning",
    tags: ["NLP", "Flask", "Stylometry", "CodePath AI 201"],
    description: "A Flask API that scores submitted text for likely AI authorship by combining three independent signals, engineered so disagreement between signals pulls the verdict toward “unsure” rather than a false-confident guess. Built for CodePath's AI Engineering (AI 201) coursework.",
    details: [
      "Three signals score each submission 0–1: GPT-2 perplexity (model signal), sentence-length variance/type-token ratio/punctuation density (stylometric signal), and distance from a generic function-word/word-length center (lexical signal, stretch).",
      "scoring.combine_signals takes a weighted average rather than a veto, so two disagreeing signals pull the combined score toward 0.5 (“unsure”) - the label that costs a writer nothing - instead of forcing a confident wrong call.",
      "Routes for /submit, /appeal, and /verify (verified-human credential), with every decision logged to an audit trail and rate limiting against repeated attack probing.",
      "Refactored validation in response to grader feedback - deduped three near-identical checks into shared helpers, centralized tunables, and added tests."
    ],
    tech: ["Python", "Flask", "GPT-2", "Stylometry", "NLP"],
    github: "https://github.com/EyobelG/ai201-project4-provenance-guard-starter-v2026",
    impact: "Makes the blind spots of each AI-detection signal explicit - and treats signal disagreement as a real uncertainty finding, not noise to average away."
  },
  {
    id: "proj-20",
    title: "Gursha",
    category: "Web Apps",
    tags: ["iOS", "SwiftUI", "SwiftData", "Gemini", "AR", "SceneKit"],
    description: "A native iOS app that teaches Ethiopian cooking hands-free - a deterministic recipe engine paired with a Gemini conversational layer that explains and translates but can never alter a step or amount.",
    details: [
      "Recipe state machine owns exact amounts, timers, and doneness cues; Gemini only explains, translates, and answers questions against that fixed state, never inventing or changing a step.",
      "Hands-free cooking loop: natural voice narration/Q&A via the Gemini Live API, offline Apple Speech commands (next/back/repeat) that work without network, and concurrent step timers with voice announcements on completion.",
      "Live camera-check flow - a photo of the pot mid-step is judged against the recipe's doneness cue by Gemini's vision model and the verdict is spoken aloud.",
      "SwiftData-backed favorites, shopping list (auto-built and scaled from recipe ingredients), and schema.org/Recipe import from any URL, clearly flagged as user-imported versus validator-reviewed.",
      "Independent serving-size and spice-level scaling (spice multiplier applies only to spice-scaling ingredients, not the whole recipe), plus a custom 3D hero scene built in SceneKit from procedural geometry and a particle system - no 3D asset files, no external model."
    ],
    tech: ["Swift", "SwiftUI", "SwiftData", "Firebase AI Logic (Gemini Live + Vision)", "AVFoundation", "SceneKit"],
    github: "https://github.com/EyobelG/gursha",
    impact: "Separates what a recipe app must never get wrong (amounts, steps, timers) from what an LLM is good at (explaining, translating, judging a photo) - so the AI layer helps without being trusted to cook."
  }
];

export const EXPERIENCE_DATA: Experience[] = [
  {
    id: "exp-scoop",
    role: "Core Model Engineer - SCOOP Carbon Accounting",
    organization: "Tufts Auster Center for Applied Innovation and Research",
    location: "Medford, MA (Hybrid)",
    period: "September 2026 – Present",
    type: "Engineering",
    logoKey: "SCOOP",
    bullets: [
      "Core Model Engineer on SCOOP (Sustainable Carbon Options with Open Protocols), the Auster Center's Environmental Innovation initiative building the missing accounting infrastructure for carbon markets - a general liability-and-asset MMRV (Measurement, Monitoring, Reporting, and Validation) framework.",
      "Designing the SCOOP core model stack with the Data Engineering and Impact Network teams: cloud-based transformation and normalization of carbon claims and emissions across the carbon data supply chain, so credits can be compared, restated, and traced back to their dynamic physical origin.",
      "Mapping requirements against the SCOOP principles - interoperability, measurable externalities, verifiability, decentralization, privacy, scalability, and traceability - and instantiating the IEEE P7802 standard incrementally through prototypes with carbon project owners, raters, registries, and market makers.",
      "Building and testing core model instances for reuse at scale (high processing volumes) and scope (multiple industries measuring claims, offsets, verifications, registries, and settlements), including API and self-service architecture for corporate and academic developers, policy makers, and auditors.",
      "Evaluating and selecting tooling with the data engineering team - ETL and data movement, privacy and blockchain primitives, AI-assisted development - plus secure code versioning, DevOps, and threat modeling for the platform."
    ],
    skills: ["Software Architecture", "API Development", "Python", "Cloud (AWS/GCP/Azure)", "Data Modeling", "ETL", "Secure Coding", "DevOps", "Carbon Accounting", "IEEE P7802"]
  },
  {
    id: "exp-1",
    role: "Resident Counselor (Wharton Summer Discovery)",
    organization: "The Wharton School - San Francisco",
    location: "San Francisco Bay Area / USF Campus",
    period: "July 2025 – August 2025",
    type: "Leadership",
    bullets: [
      "Collaborated with a team of 10 staff members to manage the residential life and wellness of pre-college high school students on campus.",
      "Supervised daily program logistics, social activities, academic schedules, and off-campus excursions around the San Francisco Bay Area.",
      "Provided close mentorship, helping students navigate academic rigor, build social confidence, and transition smoothly."
    ],
    skills: ["Leadership", "Community Management", "Logistics Planning", "Crisis Resolution"]
  },
  {
    id: "exp-2",
    role: "Residential Math Faculty",
    organization: "EF Academy Pasadena",
    location: "Pasadena, CA",
    period: "August 2024 – May 2025",
    type: "Teaching",
    bullets: [
      "Served as a full-time mathematics instructor responsible for teaching AP Calculus BC (2 sections), Linear Algebra, and Integrated Math 3.",
      "Co-taught 'Innovation and Impact' - a project-based class encouraging students to design community-driven solutions mapped to UN Sustainable Goals.",
      "Applied Project-Based Learning (PBL) and Competency-Based Learning (CBL) to stimulate deep mathematical reasoning and application.",
      "Facilitated the Outdoor Sports Club twice a week, leading recreational hiking, climbing, and running excursions."
    ],
    skills: ["AP Calculus BC", "Linear Algebra", "Project-Based Learning", "Pedagogy", "Coaching"],
    courses: [
      {
        name: "AP Calculus BC",
        description: "Rigorous university-level single-variable calculus covering derivatives, integrals, and power series.",
        syllabus: [
          "Limits and Continuity",
          "Advanced Differentiation Techniques",
          "Applications of Derivatives & Extreme Values",
          "Integration and Accumulation of Change",
          "Differential Equations & Separation of Variables",
          "Infinite Series, Taylor, and Maclaurin expansions"
        ],
        evaluations: [
          { metric: "Student Mastery Score", score: "4.8 / 5.0" },
          { metric: "AP Exam Pass Rate Estimate", score: "96%" }
        ]
      },
      {
        name: "Linear Algebra",
        description: "High-level vector space mathematics, matrix linear transformations, determinants, and eigensystems.",
        syllabus: [
          "Systems of Linear Equations",
          "Matrix Algebra & Inverse Matrices",
          "Vector Spaces, Bases, and Subspaces",
          "Eigenvalues, Eigenvectors, & Diagonalization",
          "Orthogonality, Projections, and Least Squares"
        ],
        evaluations: [
          { metric: "Course Recommendation Rate", score: "94%" },
          { metric: "Clarity of Presentation", score: "4.9 / 5.0" }
        ]
      }
    ]
  },
  {
    id: "exp-3",
    role: "Resident Counselor",
    organization: "UMass Amherst Pre-College (Summer Discovery)",
    location: "Amherst, MA",
    period: "June 2024 – August 2024",
    type: "Leadership",
    bullets: [
      "Oversaw student safety, emotional wellness, and community integration for biweekly cohorts of pre-college students.",
      "Coordinated group team-building exercises and solved fast-paced residential conflicts."
    ],
    skills: ["Mentorship", "Problem-Solving", "Public Speaking", "Community Care"]
  },
  {
    id: "exp-4",
    role: "Penn Teaching Fellow in Mathematics",
    organization: "Northfield Mount Hermon School",
    location: "Gill, MA",
    period: "August 2022 – May 2024",
    type: "Teaching",
    bullets: [
      "Selected for the highly competitive Penn Residency Master's program. Designed and taught independent full-year courses in Linear Algebra, Advanced Calculus I, Algebra II, and Diversity & Social Justice.",
      "Advised cohorts of 6-7 high school students, maintaining regular reports with parents and counseling boards regarding academic growth.",
      "Led weekly mathematical help desk sessions in the NMH Math/Science Center.",
      "Did intensive pedagogy research, developing a portfolio focused on 'Grading for Equity' and student cognitive motivation."
    ],
    skills: ["Curriculum Design", "Equitable Grading", "Advanced Calculus", "Dorm Supervision", "Advising"],
    courses: [
      {
        name: "Advanced Calculus I",
        description: "An inquiry-based real analysis seminar covering supremum axioms, Cauchy sequences, and topology of the real line.",
        syllabus: [
          "Completeness Axiom & Infimum/Supremum",
          "Limits & Convergence of Sequences",
          "Open, Closed, and Compact sets in R",
          "Limits of Functions & Continuous functions",
          "Intermediate & Mean Value Theorems",
          "Introductory Riemann Integration theory"
        ],
        evaluations: [
          { metric: "Instruction Rigor Rating", score: "4.8 / 5.0" },
          { metric: "Student Intellectual Engagement", score: "95%" }
        ]
      },
      {
        name: "Diversity & Social Justice",
        description: "An interdisciplinary seminar exploring institutional power structures, identity dynamics, and statistical modeling of gerrymandering and voting equity.",
        syllabus: [
          "Frameworks of Oppression and Privilege",
          "History of Civil Rights Movements",
          "Mathematical Modeling of Gerrymandering (Graph Cuts & Polsby-Popper)",
          "Socio-Economic Deserts & Algorithmic Biases",
          "Student-Led Equity Action Projects"
        ],
        evaluations: [
          { metric: "Pedagogy Effectiveness", score: "4.7 / 5.0" },
          { metric: "Inclusivity Classroom Rating", score: "98%" }
        ]
      }
    ]
  },
  {
    id: "exp-5",
    role: "Undergraduate Researcher & Author",
    organization: "SMALL REU (Williams College)",
    location: "Williamstown, MA",
    period: "June 2021 – August 2021",
    type: "Research",
    bullets: [
      "Joined the prestigious SMALL REU Chip-Firing Project, working in one of the premier undergraduate mathematics programs in the United States.",
      "Collaborated with Prof. Ralph Morrison and a team of researchers to co-author four research papers regarding divisior theory, scramble number, and higher gonality of graphs.",
      "Presented research findings and open conjectures at the national Young Mathematicians Conference."
    ],
    skills: ["Graph Theory", "Algebraic Combinatorics", "Academic Writing", "LaTeX", "Collaboration"]
  },
  {
    id: "exp-6",
    role: "Mathematics Teaching Assistant",
    organization: "Williams College Mathematics Dept",
    location: "Williamstown, MA",
    period: "February 2021 – June 2022",
    type: "Teaching",
    bullets: [
      "TA for MATH 341 (Probability) under Professor Mihai Stoiciu, grading assignments and running weekly interactive review sessions for 40+ students.",
      "TA for MATH 435 (Chip-firing Games on Graphs) under Professor Ralph Morrison, supporting research projects and holding individual office hours."
    ],
    skills: ["Probability Theory", "Chip-Firing Games", "Office Hours", "Technical Explanation"]
  },
  {
    id: "exp-7",
    role: "Mathematics Research Assistant",
    organization: "Williams College Math Dept (with Prof. Chad Topaz)",
    location: "Williamstown, MA",
    period: "June 2020 – September 2020",
    type: "Research",
    bullets: [
      "Researched differential equation models of vegetation patterns, simulating biological spatial clustering in dryland ecosystems.",
      "Wrote analysis scripts in MATLAB, Mathematica, and LaTeX to model pattern nucleation boundaries."
    ],
    skills: ["MATLAB", "Mathematica", "Differential Equations", "Numerical Simulation"]
  }
];

export const SKILLS_DATA = {
  programming: [
    { name: "C/C++", level: 95 },
    { name: "Python", level: 90 },
    { name: "Java", level: 85 },
    { name: "Go", level: 80 },
    { name: "JavaScript / TS", level: 88 },
    { name: "Assembly", level: 85 },
    { name: "SQL", level: 80 },
    { name: "MySQL", level: 85 },
    { name: "PostgreSQL", level: 80 },
    { name: "Scheme", level: 75 },
    { name: "Standard ML (SML)", level: 75 },
    { name: "μSmalltalk", level: 75 },
    { name: "R", level: 75 },
    { name: "MATLAB", level: 80 }
  ],
  webDev: [
    "React",
    "Node.js",
    "Express",
    "FastAPI",
    "Vite",
    "MongoDB",
    "REST APIs",
    "Tailwind CSS",
    "HTML5 / CSS3",
    "JSON / AJAX",
    "Heroku & Render",
    "CI/CD (GitHub Actions)",
    "Cloud Computing (in progress, Tufts, Fall 2026)",
    "Next.js",
    "Supabase & Row-Level Security",
    "Vercel",
    "Vitest",
    "Transactional Email (Brevo / SMTP)",
    "Client-side EPUB Parsing"
  ],
  mathScience: [
    "Graph Theory",
    "Algebraic Combinatorics",
    "Linear Algebra",
    "Probability & Statistics",
    "Differential Equations",
    "Data Visualization (D3.js)",
    "Machine Learning",
    "PyTorch",
    "Scikit-Learn",
    "XGBoost",
    "Model Evals (AUROC, Subgroup Fairness, Error Analysis)",
    "Multimodal ML",
    "Computer Vision (CNNs, ViT)",
    "Feature Engineering",
    "Model Ensembling",
    "Cross-Validation (StratifiedGroupKFold)",
    "Hyperparameter Tuning",
    "Imbalanced Data Handling",
    "LaTeX",
    "Algorithm Design"
  ],
  languages: [
    { name: "English", proficiency: "Full Professional" },
    { name: "Amharic", proficiency: "Native / Bilingual" },
    { name: "French", proficiency: "Introductory" }
  ]
};

export const CERTIFICATIONS: Certification[] = [
  {
    name: "AI Engineering (AI 201) Certificate",
    provider: "CodePath",
    date: "Dec 2026",
    link: "https://certificates.codepath.org/37d4e4fe-b1d7-4d17-a3b6-25ecee55d7c5.pdf"
  },
  {
    name: "Go (Intermediate) Certificate",
    provider: "HackerRank",
    date: "Oct 2026",
    link: "https://www.hackerrank.com/certificates/5148296a4728"
  },
  {
    name: "Frontend Developer (React) Certificate",
    provider: "HackerRank",
    date: "Sep 2026",
    link: "https://www.hackerrank.com/certificates/iframe/dc5ee18b3ff2"
  },
  {
    name: "Model Context Protocol: Advanced Topics",
    provider: "Anthropic",
    date: "Aug 2026",
    link: "https://verify.skilljar.com/c/vwjx3zrdzq5i"
  },
  {
    name: "SQL (Advanced) Certificate",
    provider: "HackerRank",
    date: "Aug 2026",
    link: "https://www.hackerrank.com/certificates/iframe/ca1c64090e5b"
  },
  {
    name: "Software Engineer Certificate",
    provider: "HackerRank",
    date: "Aug 2026",
    link: "https://www.hackerrank.com/certificates/iframe/6ddceb72acc4"
  },
  {
    name: "REST API (Intermediate) Certificate",
    provider: "HackerRank",
    date: "Aug 2026",
    link: "https://www.hackerrank.com/certificates/iframe/058d3276c362"
  },
  {
    name: "C# (Basic) Certificate",
    provider: "HackerRank",
    date: "Aug 2026",
    link: "https://www.hackerrank.com/certificates/iframe/2388335d79e3"
  },
  {
    name: "AI Fluency for Builders",
    provider: "Anthropic",
    date: "Aug 2026",
    link: "https://verify.skilljar.com/c/jhzjgunj5bdz"
  },
  {
    name: "Applied AI Foundations",
    provider: "OpenAI Academy",
    date: "Jun 2026",
    link: "https://academy.openai.com/home/certificate/un0leifgya"
  },
  {
    name: "Introduction to Model Context Protocol (MCP)",
    provider: "Anthropic",
    date: "Jun 2026",
    link: "https://verify.skilljar.com/c/ep65oewbfxqf"
  },
  {
    name: "Agents and Workflows",
    provider: "OpenAI Academy",
    date: "Jun 2026",
    link: "https://academy.openai.com/home/certificate/zhj17oaovu"
  },
  {
    name: "AI Fluency for students",
    provider: "Anthropic",
    date: "Jun 2026",
    link: "https://verify.skilljar.com/c/ddapxvd593hq"
  },
  {
    name: "Introduction to agent skills",
    provider: "Anthropic",
    date: "Jun 2026",
    link: "https://verify.skilljar.com/c/2j9qmfq3ubuq"
  },
  {
    name: "Applied Skills: Create agents in Microsoft Copilot Studio",
    provider: "Microsoft",
    date: "Jun 2026",
    link: "https://learn.microsoft.com/api/credentials/share/en-us/GebreEyobel-1602/AE4C7762F9CB4710?sharingId=3F2F02C3E5253A2D"
  },
  {
    name: "Hands-On AI: Build a Generative Language Model from Scratch",
    provider: "LinkedIn Learning",
    date: "Jun 2026",
    link: "https://www.linkedin.com/learning/certificates/ff98d5022372e54e640776e452690f2645f900816933507843dc982841c45b1f"
  },
  {
    name: "Learn C: Pointers and Memory",
    provider: "Codecademy",
    date: "Jan 2026",
    link: "https://www.codecademy.com/profiles/ethiopianeph/certificates/3c4790154f3548a087a71a7f5b3cea25"
  },
  {
    name: "Learn C++",
    provider: "Codecademy",
    date: "Jun 2025",
    link: "https://www.codecademy.com/profiles/ethiopianeph/certificates/b74a2390dfc4127fa5d43fe147425ad0"
  },
  {
    name: "Social & Behavioral Research Investigators",
    provider: "CITI Program",
    date: "May 2026",
    link: "https://www.citiprogram.org/verify/?w0ac48d32-ae96-442e-96e8-4b55afe7f7b8-37250811"
  }
];

export const OPEN_SOURCE_DATA: import("./types").OpenSourceContribution[] = [
  {
    id: "career-ops-terminal-card-example",
    project: "career-ops",
    repo: "career-ops-hq/career-ops",
    repoUrl: "https://github.com/career-ops-hq/career-ops",
    siteUrl: "https://career-ops.org/",
    logo: "/logos/career-ops.svg",
    date: "Dec 2026",
    stack: ["Markdown", "CLI UX"],
    highlight: "Opt-In Colored ASCII-Art Terminal Card Layout Example",
    summary:
      "Added an opt-in, commented terminal job-list card formatting example to modes/_custom.template.md under Output Preferences, featuring an 80-column color-striped CAREER-OPS ASCII-art banner, card borders, 4-color match tiers, and progress meters so job listings stay readable in 80-120 column terminals without wide-table wrapping.",
    details: [
      "Designed the template so numeric scores only appear when an A-F evaluation exists, and tier/meter indicators are omitted for URL-only pending listings.",
      "Opened issue #9382 and shipped as a non-breaking user-layer template example without altering system scoring or output defaults."
    ],
    prs: [
      {
        number: "#9383",
        title: "docs(custom): add colored ASCII-art terminal card example",
        url: "https://github.com/career-ops-hq/career-ops/pull/9383",
        mergedDate: "Dec 18, 2026"
      }
    ]
  },
  {
    id: "career-ops-ideas-mode",
    project: "career-ops",
    repo: "career-ops-hq/career-ops",
    repoUrl: "https://github.com/career-ops-hq/career-ops",
    siteUrl: "https://career-ops.org/",
    logo: "/logos/career-ops.svg",
    date: "Nov 2026",
    stack: ["Node.js", "Automated Testing"],
    highlight: "New Mode: Project & Certification Ideas From a JD's Skill Gaps",
    summary:
      "Added an /career-ops ideas mode: runs the existing zero-LLM skill-gap extractor against a single job description, proposes up to 5 scored project ideas tied to named gaps, and suggests 3-5 verified-link certifications/courses (free and paid) -- all proposals only, writing nothing to the user's CV or profile files.",
    details: [
      "Wired into the shared mode router and mirrored byte-identical across five directory-plugin copies, with regression tests covering the router wiring and mode contract."
    ],
    prs: [
      {
        number: "#7929",
        title: "feat(ideas): project ideas from a JD's skill gaps",
        url: "https://github.com/career-ops-hq/career-ops/pull/7929",
        mergedDate: "Nov 29, 2026"
      }
    ]
  },
  {
    id: "career-ops-certifications",
    project: "career-ops",
    repo: "career-ops-hq/career-ops",
    repoUrl: "https://github.com/career-ops-hq/career-ops",
    siteUrl: "https://career-ops.org/",
    logo: "/logos/career-ops.svg",
    date: "Nov 2026",
    stack: ["Node.js", "Automated Testing"],
    highlight: "Dedicated Certifications Section for CV Generation",
    summary:
      "Mapped certification/credential links (Credly, Coursera, cloud-provider) in the /career-ops add mode to a dedicated ## Certifications CV section, created automatically when absent, instead of folding them into Education.",
    details: [
      "Added regression tests covering section mapping, automatic section creation, and duplicate detection on rerun."
    ],
    prs: [
      {
        number: "#7957",
        title: "feat(add): map certifications to dedicated Certifications section",
        url: "https://github.com/career-ops-hq/career-ops/pull/7957",
        mergedDate: "Nov 29, 2026"
      }
    ]
  },
  {
    id: "career-ops",
    project: "career-ops",
    repo: "career-ops-hq/career-ops",
    repoUrl: "https://github.com/career-ops-hq/career-ops",
    siteUrl: "https://career-ops.org/",
    logo: "/logos/career-ops.svg",
    date: "Nov 2026",
    stack: ["Node.js", "Playwright", "Automated Testing"],
    highlight: "Incremental Scan Persistence & Sweep-Floor Isolation",
    summary:
      "Refactored the Interamt browser scanner (scan-interamt.mjs) to flush results immediately after each keyword instead of buffering until sweep completion, preventing data loss on interrupted Playwright runs.",
    details: [
      "Isolated the full-sweep date floor in data/interamt-sweep-state.json so partial and --keyword runs never advance the global scan date past unsearched keywords.",
      "Added regression tests (tests/scan-interamt-sweep-date-floor.test.mjs) simulating mid-sweep termination to prove state preservation."
    ],
    prs: [
      {
        number: "#7608",
        title: "fix: flush Interamt scan results per-keyword, not at run end",
        url: "https://github.com/career-ops-hq/career-ops/pull/7608",
        mergedDate: "Nov 28, 2026"
      }
    ]
  },
  {
    id: "mcp-servers-memory-perf",
    project: "Model Context Protocol servers",
    repo: "modelcontextprotocol/servers",
    repoUrl: "https://github.com/modelcontextprotocol/servers",
    date: "Nov 2026",
    stack: ["Node.js", "Algorithms"],
    highlight: "O(N·M + M²) Write-Path Scans Identified, ~79x Fix Merged",
    summary:
      "Filed and triaged a performance issue on the official memory MCP server: identified six KnowledgeGraphManager write methods doing linear/quadratic scans instead of Set/Map lookups, with line-level citations and a benchmark proving the fix.",
    details: [
      "Benchmarked createEntities, createRelations, addObservations, deleteEntities, deleteObservations, and deleteRelations on a 10,000-relation graph with a 2,000-relation batch: 329.71ms vs. 4.17ms (~79x) for a Set-indexed rewrite.",
      "Issue closed as completed and merged into milestone v2.7.0 via PR #5724 (fix authored and merged by the repo maintainer)."
    ],
    prs: [],
    issues: [
      {
        number: "#5693",
        title: "memory: replace O(N*M + M^2) linear scans in KnowledgeGraphManager write tools with Set/Map lookups",
        url: "https://github.com/modelcontextprotocol/servers/issues/5693",
        status: "Closed · Completed",
        fixedByUrl: "https://github.com/modelcontextprotocol/servers/pull/5724"
      }
    ]
  },
  {
    id: "datafusion-comet",
    project: "Apache DataFusion Comet",
    repo: "apache/datafusion-comet",
    repoUrl: "https://github.com/apache/datafusion-comet",
    date: "Nov 2026",
    stack: ["Rust", "Apache Arrow", "Algorithms"],
    highlight: "Zero-Regression Banded Levenshtein Refactor",
    summary:
      "Extracted duplicated ASCII and Unicode banded-Levenshtein-distance implementations into a single generic helper while preserving the existing ASCII fast path with no logic change.",
    details: [
      "Unified two parallel string-distance code paths into a clean generic implementation without regressing ASCII throughput."
    ],
    prs: [
      {
        number: "#7154",
        title: "refactor: deduplicate ASCII and char paths in levenshtein_distance_with_threshold",
        url: "https://github.com/apache/datafusion-comet/pull/7154",
        mergedDate: "Nov 15, 2026"
      }
    ]
  },
  {
    id: "scheme-cookbook",
    project: "New Scheme Cookbook",
    repo: "schemedoc/cookbook",
    repoUrl: "https://github.com/schemedoc/cookbook",
    date: "Oct 2026",
    stack: ["R7RS Scheme", "Algorithms"],
    highlight: "Linear-Time String Split & Recipe Correctness",
    summary:
      "Rewrote a quadratic string-split implementation into a linear single-pass walk (closing an open issue) and fixed four separate recipe bugs across R7RS Scheme examples.",
    details: [
      "Eliminated O(n^2) string-splitting overhead with a single-pass traversal.",
      "Resolved an undefined-procedure call, an unbounded substring search, non-portable numeric equality, and invalid R7RS literal syntax."
    ],
    prs: [
      {
        number: "#79",
        title: "Fix accidentally quadratic string-split",
        url: "https://github.com/schemedoc/cookbook/pull/79",
        mergedDate: "Oct 22, 2026"
      },
      {
        number: "#78",
        title: "Fix correctness bugs in four recipes",
        url: "https://github.com/schemedoc/cookbook/pull/78",
        mergedDate: "Oct 22, 2026"
      }
    ]
  }
];
