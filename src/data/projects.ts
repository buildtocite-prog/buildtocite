export type StreamCode =
  | 'CSE'
  | 'AI_DS'
  | 'ECE'
  | 'IT'
  | 'EEE'
  | 'MECH'
  | 'AERO'
  | 'CHEM'
  | 'BIOMED'
  | 'CIVIL';

export interface BomItem {
  category: string;
  item: string;
  spec: string;
  costInr: number;
}

export interface AiPromptSpec {
  platform: string;
  purpose: string;
  prompt: string;
}

export interface ProjectPhase {
  step: number;
  phase: string;
  title: string;
  details: string;
  aiPrompts: AiPromptSpec[];
}

export interface VivaItem {
  q: string;
  a: string;
}

export interface ProjectBlueprint {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  stream: StreamCode;
  branches: string[];
  tags: string[];
  difficulty: 'foundational' | 'intermediate' | 'capstone' | 'research_grade';
  costInr: number;
  weeks: number;
  problemStatement: string;
  bom: BomItem[];
  phases: ProjectPhase[];
  noveltyAngle: string;
  targetVenues: string[];
  metrics: string[];
  viva: VivaItem[];
}

export const STREAM_META: Record<
  StreamCode,
  { code: string; short: string; label: string; desc: string; banner: string }
> = {
  CSE: {
    code: '01',
    short: 'CSE',
    label: 'Computer Science Engineering (CSE)',
    desc: 'Distributed systems, compilers, cloud-native architectures, edge computing, and full-stack software products.',
    banner: '/images/streams/cse.jpg',
  },
  AI_DS: {
    code: '02',
    short: 'AI & DS',
    label: 'AI, Machine Learning & Data Science',
    desc: 'Agentic RAG pipelines, multimodal vision models, federated learning, time-series forecasting, and MLOps.',
    banner: '/images/streams/ai-ds.jpg',
  },
  ECE: {
    code: '03',
    short: 'ECE',
    label: 'Electronics & Communication (ECE)',
    desc: 'RISC-V RTL & VLSI design, STM32/ESP32-S3 embedded firmware, 5G NR physical layer, RF & IoT edge nodes.',
    banner: '/images/streams/ece.jpg',
  },
  IT: {
    code: '04',
    short: 'IT',
    label: 'Information Technology (IT)',
    desc: 'Zero-trust cybersecurity, Kubernetes cloud infrastructure, enterprise API gateways, and automated DevSecOps.',
    banner: '/images/streams/it.jpg',
  },
  EEE: {
    code: '05',
    short: 'EEE',
    label: 'Electrical & Electronics (EEE)',
    desc: 'EV traction inverters, active BMS balancing, MPPT solar microgrids, smart grid protection, and power quality.',
    banner: '/images/streams/eee.jpg',
  },
  MECH: {
    code: '06',
    short: 'MECH',
    label: 'Mechanical Engineering',
    desc: 'AMR mobile robotics, generative topology optimization, CFD thermal cooling, digital twins, and CNC predictive health.',
    banner: '/images/streams/mech.jpg',
  },
  AERO: {
    code: '07',
    short: 'AERO',
    label: 'Aerospace Engineering',
    desc: 'VTOL tilt-rotor UAVs, PX4 autonomous flight control, CubeSat ADCS attitude determination, and supersonic CFD.',
    banner: '/images/streams/aero.jpg',
  },
  CHEM: {
    code: '08',
    short: 'CHEM',
    label: 'Chemical Engineering',
    desc: 'PEM green hydrogen electrolyzers, CO2 direct air capture, ASPEN process intensification, and continuous flow synthesis.',
    banner: '/images/streams/chem.jpg',
  },
  BIOMED: {
    code: '09',
    short: 'BIOMED',
    label: 'Biomedical Engineering',
    desc: '12-lead wearable ECG arrhythmia detection, cuffless PPG blood pressure, EMG bionic prosthetics, and point-of-care diagnostics.',
    banner: '/images/streams/biomed.jpg',
  },
  CIVIL: {
    code: '10',
    short: 'CIVIL',
    label: 'Civil Engineering',
    desc: 'Low-carbon geopolymer concrete, structural health monitoring (SHM), GIS flood routing, and automated BIM digital twins.',
    banner: '/images/streams/civil.jpg',
  },
};

export function normalizeStreamCode(raw: string | null | undefined): StreamCode | null {
  if (!raw) return null;
  if (raw in STREAM_META) return raw as StreamCode;
  if (raw === 'CS_IT') return 'CSE';
  if (raw === 'ECE_EEE') return 'ECE';
  if (raw === 'MECH_AERO') return 'MECH';
  if (raw === 'CHEM_BIO_TEXTILE') return 'CHEM';
  if (raw === 'CIVIL_ENV') return 'CIVIL';
  return null;
}

interface SeedSpec {
  stream: StreamCode;
  topics: {
    title: string;
    stack: string;
    cost: number;
    weeks: number;
    tags: string[];
    novelty: string;
    metric: string;
  }[];
}

const STREAM_SEEDS: SeedSpec[] = [
  {
    stream: 'CSE',
    topics: [
      { title: 'Deterministic Raft Consensus Key-Value Store in Rust', stack: 'Rust, Tokio, gRPC, Docker', cost: 0, weeks: 10, tags: ['Distributed Systems', 'Rust', 'Consensus'], novelty: 'Sub-millisecond leader lease read optimization under asymmetric network partitions.', metric: '99th-percentile write latency < 4.2 ms at 25k ops/sec' },
      { title: 'eBPF Kernel-Level Container Syscall Anomaly Firewall', stack: 'C, eBPF, libbpf, Go, Linux 6.x', cost: 0, weeks: 9, tags: ['Linux Kernel', 'eBPF', 'Systems'], novelty: 'Zero-copy ring-buffer syscall sequence profiling blocking container escape in < 120 µs.', metric: 'CPU overhead < 1.8% with 99.4% zero-day exploit block rate' },
      { title: 'CRDT Offline-First Collaborative Code & Whiteboard Engine', stack: 'TypeScript, Yjs, WebRTC, IndexedDB', cost: 0, weeks: 8, tags: ['CRDT', 'WebRTC', 'Local-First'], novelty: 'Delta-state compression reducing peer sync bandwidth by 68% on high-latency mobile networks.', metric: 'State convergence < 35 ms across 50 concurrent peers' },
      { title: 'WebAssembly Serverless Sandbox with Cold-Start Snapshots', stack: 'Rust, Wasmtime, Firecracker, HTTP/3', cost: 0, weeks: 10, tags: ['WebAssembly', 'Cloud', 'Runtime'], novelty: 'Copy-on-write linear memory snapshotting cutting function cold-start latency below 1.5 ms.', metric: '14x faster cold start vs standard Docker container runtime' },
      { title: 'LSM-Tree Storage Engine with Learned Bloom Filters', stack: 'C++20, RocksDB API, Python', cost: 0, weeks: 10, tags: ['Databases', 'Storage', 'C++'], novelty: 'Adaptive neural prefix filter cutting unnecessary SSTable disk seeks by 41%.', metric: '34% higher point-lookup throughput under Zipfian workloads' },
      { title: 'GPU-Accelerated Graph Shortest-Path & Community Engine', stack: 'CUDA C++, CMake, Python Bindings', cost: 0, weeks: 9, tags: ['CUDA', 'Parallel Computing', 'Graphs'], novelty: 'Warp-centric frontier compaction eliminating thread divergence on power-law graphs.', metric: '18x speedup over multi-threaded CPU NetworkX baseline' },
      { title: 'Zero-Knowledge Proof Academic Credential Verifier', stack: 'Circom, SnarkJS, Solidity, Next.js', cost: 0, weeks: 8, tags: ['ZK-SNARK', 'Cryptography', 'Web3'], novelty: 'Selective CGPA threshold proof without revealing student identity or transcript hash.', metric: 'Proof generation < 1.9 s in browser WebAssembly' },
      { title: 'LLVM Custom Compiler Pass for Automatic Loop Vectorization', stack: 'C++, LLVM 18, Clang, SPEC Benchmarks', cost: 0, weeks: 11, tags: ['Compilers', 'LLVM', 'HPC'], novelty: 'Polyhedral alias-cost heuristic targeting AVX2/NEON SIMD lanes automatically.', metric: '1.65x execution speedup on dense linear algebra kernels' },
      { title: 'Distributed Time-Series Telemetry Database with Gorilla Compression', stack: 'Go, Parquet, Arrow Flight, Prometheus', cost: 0, weeks: 8, tags: ['Time-Series', 'Go', 'Data Engine'], novelty: 'Adaptive delta-of-delta + XOR bit-packing achieving 1.38 bytes per sensor sample.', metric: '1.4M samples/sec ingestion on 4-vCPU node' },
      { title: 'Peer-to-Peer Encrypted Git Forge over IPFS & Libp2p', stack: 'Go, Libp2p, IPFS, Ed25519', cost: 0, weeks: 9, tags: ['P2P', 'Distributed Git', 'Security'], novelty: 'Merkle-DAG packfile deduplication enabling censorship-resistant repository mirroring.', metric: 'Zero central server dependency with < 400 ms peer discovery' },
      { title: 'Low-Latency Limit Order Book Matching Engine in C++20', stack: 'C++20, Lock-Free Ring Buffer, DPDK', cost: 0, weeks: 10, tags: ['FinTech', 'Low-Latency', 'C++'], novelty: 'Cache-line aligned intrusive price-level queues avoiding dynamic heap allocations.', metric: 'Median tick-to-trade latency of 850 nanoseconds' },
      { title: 'Automated SQL Query Optimizer Using Monte Carlo Tree Search', stack: 'PostgreSQL, Python, Rust Extension', cost: 0, weeks: 9, tags: ['Databases', 'Query Planner', 'AI'], novelty: 'Cardinality-error aware join-order search preventing catastrophic nested-loop plans.', metric: '46% reduction in p95 query runtime on JOB benchmark' },
      { title: 'Software-Defined QUIC Load Balancer with Congestion Awareness', stack: 'Rust, Quinn QUIC, eBPF XDP', cost: 0, weeks: 9, tags: ['Networking', 'QUIC', 'Systems'], novelty: 'Connection-ID consistent hashing surviving client Wi-Fi-to-5G IP migrations seamlessly.', metric: 'Zero dropped streams during active network handoff' },
      { title: 'Static Taint Analysis Engine for Node.js & Python Supply Chains', stack: 'TypeScript, Tree-sitter, Z3 SMT', cost: 0, weeks: 8, tags: ['AppSec', 'Static Analysis', 'AST'], novelty: 'Inter-procedural prototype-pollution and command-injection path solver.', metric: '94.8% precision on OWASP NodeGoat & PyPI malware corpus' },
      { title: 'Browser-Based RISC-V Multicore OS & Virtual Memory Simulator', stack: 'TypeScript, WebAssembly, React', cost: 0, weeks: 8, tags: ['Operating Systems', 'RISC-V', 'EdTech'], novelty: 'Cycle-accurate Sv39 page-table walker and cache-coherency visualizer.', metric: 'Runs xv6-riscv kernel at 45 MIPS inside browser' },
      { title: 'Geo-Distributed Event Streaming Broker with Tiered Object Storage', stack: 'Java 21 Virtual Threads, S3 MinIO', cost: 0, weeks: 10, tags: ['Messaging', 'Kafka-Like', 'Cloud'], novelty: 'Zero-disk-replication WAL offloading directly to S3-compatible object storage.', metric: '62% lower storage cost than 3-replica local NVMe clusters' },
      { title: 'Deterministic Simulation Testing Harness for Microservices', stack: 'Rust, Tokio Deterministic Runtime', cost: 0, weeks: 9, tags: ['Distributed Testing', 'Reliability'], novelty: 'Seeded virtual clock and fault-injection scheduler reproducing Heisenbugs deterministically.', metric: '100% deterministic replay of injected packet-loss schedules' },
      { title: 'Hardware-Accelerated Video Transcoding Pipeline with AV1', stack: 'C++, FFmpeg, VA-API, WebRTC', cost: 0, weeks: 8, tags: ['Multimedia', 'AV1', 'Streaming'], novelty: 'Per-scene VMAF perceptual bitrate ladder reducing streaming bandwidth by 38%.', metric: 'VMAF > 94 at 1.8 Mbps 1080p60 live stream' },
      { title: 'Semantic Code Search & Call-Graph Navigator for Monorepos', stack: 'Rust, Tree-sitter, Tantivy, ONNX', cost: 0, weeks: 8, tags: ['Developer Tools', 'Search', 'AST'], novelty: 'Hybrid BM25 symbol index fused with AST structural embeddings.', metric: '< 18 ms query latency across 1M+ lines of code' },
      { title: 'Multi-Tenant Rate Limiter & Quota Engine Using Sliding Windows', stack: 'Redis Lua, Go, Envoy ext_authz', cost: 0, weeks: 7, tags: ['API Gateway', 'Scalability', 'Go'], novelty: 'Token-bucket + adaptive load-shedding protecting upstream services under 10x traffic spikes.', metric: 'Sub-0.4 ms proxy overhead at 60k RPS' },
      { title: 'Formal Verification of Smart Contracts via Symbolic Execution', stack: 'Python, Z3 Solver, EVM Bytecode', cost: 0, weeks: 9, tags: ['Formal Methods', 'Z3', 'Security'], novelty: 'Automated invariant synthesis detecting reentrancy and integer overflow paths.', metric: 'Analyzes 500-opcode contracts in < 2.4 seconds' },
      { title: 'Energy-Aware Kubernetes Pod Scheduler for Carbon Reduction', stack: 'Go, Kubernetes Scheduler Framework', cost: 0, weeks: 8, tags: ['Green Computing', 'Kubernetes'], novelty: 'BIN-packing batch jobs onto high-efficiency nodes using real-time grid carbon intensity.', metric: '24% cluster energy reduction without SLA violations' },
      { title: 'Differential Privacy SQL Analytics Proxy for Healthcare Data', stack: 'Python, Rust, Laplace/Gaussian Noise', cost: 0, weeks: 8, tags: ['Privacy', 'Differential Privacy'], novelty: 'Per-analyst Renyi privacy budget accountant blocking membership inference attacks.', metric: 'Strict (ε=1.0, δ=1e-6) guarantee with < 4% aggregate error' },
      { title: 'Autonomous Self-Healing Microservice Mesh with Chaos Testing', stack: 'Go, Istio, Prometheus, OpenTelemetry', cost: 0, weeks: 8, tags: ['SRE', 'Observability', 'Chaos'], novelty: 'Automated circuit-breaker threshold tuning driven by p99 latency anomaly detection.', metric: 'MTTR reduced from 4.5 minutes to 14 seconds' },
      { title: 'Cross-Platform Encrypted File Sync Engine with Content-Defined Chunking', stack: 'Rust, FastCDC, BLAKE3, XChaCha20', cost: 0, weeks: 8, tags: ['Cryptography', 'Storage', 'Rust'], novelty: 'Gear-hash rolling chunker deduplicating edited binary and VM images client-side.', metric: '54% bandwidth savings on incremental file updates' },
    ],
  },
  {
    stream: 'AI_DS',
    topics: [
      { title: 'Hybrid GraphRAG Citation-Grounded Research Assistant', stack: 'Python, Neo4j, Qdrant, vLLM, FastAPI', cost: 0, weeks: 9, tags: ['GraphRAG', 'LLM', 'NLP'], novelty: 'Entity-relation knowledge graph traversal combined with dense passage reranking to eliminate hallucinations.', metric: '96.2% citation faithfulness on scientific QA benchmarks' },
      { title: '4-Bit Quantized Edge VLM for Real-Time Defect Inspection', stack: 'PyTorch, AWQ/GGUF, Jetson Orin Nano', cost: 14500, weeks: 10, tags: ['Edge AI', 'VLM', 'Quantization'], novelty: 'INT4 weight-only quantization running 3B vision-language reasoning on 15W edge module.', metric: '14 FPS inference with 95.1% zero-shot defect recall' },
      { title: 'Federated Learning Framework with Byzantine-Robust Aggregation', stack: 'PyTorch, Flower, Differential Privacy', cost: 0, weeks: 9, tags: ['Federated Learning', 'Privacy'], novelty: 'Coordinate-wise trimmed-mean gradient filtering defending against poisoned hospital/bank clients.', metric: 'Retains 93.4% accuracy under 30% malicious client poisoning' },
      { title: 'Multimodal Indian Sign Language to Speech Translator', stack: 'MediaPipe, PyTorch Transformer, Edge-TTS', cost: 0, weeks: 8, tags: ['Computer Vision', 'Accessibility'], novelty: 'Spatio-temporal skeletal graph transformer handling continuous co-articulated ISL gestures.', metric: '94.7% word recognition accuracy at 30 FPS on CPU' },
      { title: 'Physics-Informed Neural Network (PINN) for Heat Transfer PDEs', stack: 'PyTorch, DeepXDE, SciPy, Matplotlib', cost: 0, weeks: 9, tags: ['SciML', 'PINN', 'Simulation'], novelty: 'Mesh-free residual loss enforcing Navier-Stokes & Fourier boundary conditions directly.', metric: '42x faster inference than finite-volume CFD solver' },
      { title: 'Multi-Agent Financial Fraud Investigation & SAR Drafting System', stack: 'LangGraph, Python, DuckDB, XGBoost', cost: 0, weeks: 8, tags: ['Agentic AI', 'FinTech', 'Graph ML'], novelty: 'Temporal graph neural network flagging mule rings paired with auditable LLM tool-use.', metric: 'F1-score 0.91 on imbalanced transaction graphs' },
      { title: 'Low-Resource Tamil-English Code-Mixed ASR & Summarizer', stack: 'Whisper-Large-v3 LoRA, PyTorch, HuggingFace', cost: 0, weeks: 9, tags: ['Speech AI', 'Indic NLP', 'LoRA'], novelty: 'Parameter-efficient LoRA adapter trained on Tanglish technical lectures.', metric: '11.4% WER reduction over base Whisper model' },
      { title: 'Causal Uplift Modeling Engine for Churn & Retention Optimization', stack: 'DoWhy, EconML, LightGBM, Streamlit', cost: 0, weeks: 8, tags: ['Causal AI', 'Data Science'], novelty: 'Doubly-robust meta-learner isolating persuadable users from sure-things.', metric: '22% higher net retention ROI vs standard propensity model' },
      { title: 'Real-Time Satellite SAR Flood Extent Segmentation Pipeline', stack: 'PyTorch, SegFormer, Sentinel-1, GDAL', cost: 0, weeks: 9, tags: ['Geospatial AI', 'Remote Sensing'], novelty: 'Dual-polarization VV/VH speckle-resistant transformer segmenting floodwater through cloud cover.', metric: 'IoU 0.87 across monsoon flood benchmarks' },
      { title: 'Speculative Decoding Engine for 2.8x Faster Local LLM Serving', stack: 'PyTorch, CUDA, HuggingFace Transformers', cost: 0, weeks: 8, tags: ['LLM Systems', 'Inference'], novelty: '160M draft model verifying 5 tokens per forward pass with lossless output distribution.', metric: '2.75x tokens/sec throughput on single consumer GPU' },
      { title: 'Self-Supervised Time-Series Foundation Model for Grid Load Forecasting', stack: 'PyTorch, PatchTST, Pandas, Optuna', cost: 0, weeks: 8, tags: ['Time-Series', 'Forecasting'], novelty: 'Masked patch pretraining generalizing across unseen substation load profiles.', metric: 'MAPE 3.1% on 24-hour ahead demand forecasting' },
      { title: 'Synthetic Tabular Data Generator with Differential Privacy', stack: 'PyTorch, CTGAN, SDV, Opacus', cost: 0, weeks: 8, tags: ['Synthetic Data', 'Privacy'], novelty: 'Mode-specific normalization preserving rare-class correlations under DP-SGD.', metric: '97% downstream classifier utility parity' },
      { title: 'Automated Root-Cause Analysis on Microservice Logs & Traces', stack: 'Python, Drain3, GNN, OpenTelemetry', cost: 0, weeks: 8, tags: ['AIOps', 'Anomaly Detection'], novelty: 'Dependency-graph causal propagation isolating faulty service pods within seconds.', metric: 'Top-1 root-cause localization accuracy of 91.5%' },
      { title: 'Hallucination & Toxicity Guardrail Classifier for Enterprise LLMs', stack: 'DeBERTa-v3, ONNX Runtime, FastAPI', cost: 0, weeks: 7, tags: ['AI Safety', 'Guardrails', 'NLP'], novelty: 'Distilled NLI cross-encoder verifying premise-hypothesis entailment in 14 ms.', metric: 'AUROC 0.96 with < 15 ms API latency' },
      { title: '3D Point-Cloud LiDAR Object Detection for Indian Urban Traffic', stack: 'PyTorch, OpenPCDet, PointPillars', cost: 0, weeks: 10, tags: ['Autonomous Driving', '3D Vision'], novelty: 'Custom anchor calibration for auto-rickshaws, two-wheelers, and unstructured lanes.', metric: 'mAP 74.2% at 38 FPS on KITTI/IDD-3D' },
      { title: 'Reinforcement Learning Dynamic Traffic Signal Controller', stack: 'SUMO Traffic Sim, Stable-Baselines3 PPO', cost: 0, weeks: 8, tags: ['Reinforcement Learning', 'Smart City'], novelty: 'Multi-intersection pressure-based reward reducing emergency vehicle wait times.', metric: '31% lower average intersection queue delay' },
      { title: 'OCR-Free Document Information Extraction Transformer', stack: 'PyTorch, Donut/Qwen-VL, FastAPI', cost: 0, weeks: 8, tags: ['Document AI', 'Vision-Language'], novelty: 'End-to-end pixel-to-JSON invoice and lab-report parser handling skewed scans.', metric: '95.8% field-level F1 without external OCR engine' },
      { title: 'Continual Learning Image Classifier Without Catastrophic Forgetting', stack: 'PyTorch, Avalanche, ResNet-50', cost: 0, weeks: 8, tags: ['Continual Learning', 'Deep Learning'], novelty: 'Gradient episodic memory replay preserving old classes across 10 incremental tasks.', metric: '88.6% average accuracy after 10 sequential class splits' },
      { title: 'Automated Data-Drift & Concept-Drift MLOps Monitoring Suite', stack: 'Python, Evidently, Kolmogorov-Smirnov, FastAPI', cost: 0, weeks: 7, tags: ['MLOps', 'Data Quality'], novelty: 'Wasserstein distance feature-shift detector triggering automated shadow retraining.', metric: 'Detects covariate shift 6 hours before accuracy drop' },
      { title: 'Neural Architecture Search (NAS) for TinyML Audio Keyword Spotting', stack: 'TensorFlow Lite Micro, ESP32-S3', cost: 1600, weeks: 9, tags: ['TinyML', 'NAS', 'Audio AI'], novelty: 'Latency-constrained evolutionary search fitting depthwise separable CNN into 95 KB RAM.', metric: '96.4% keyword accuracy in 18 ms on ESP32-S3' },
      { title: 'Knowledge-Distilled Crop Disease & Pest Triage Mobile AI', stack: 'PyTorch, MobileNetV4, TFLite', cost: 0, weeks: 7, tags: ['AgriTech', 'Mobile AI'], novelty: 'Teacher-student logit distillation running offline on entry-level Android smartphones.', metric: '95.2% accuracy across 38 crop classes in 22 ms' },
      { title: 'Explainable Credit Scoring Engine with Monotonic XGBoost & SHAP', stack: 'XGBoost, SHAP, Scikit-Learn, FastAPI', cost: 0, weeks: 7, tags: ['Explainable AI', 'FinTech'], novelty: 'Monotonicity constraints guaranteeing RBI-compliant adverse action reason codes.', metric: 'AUC 0.86 with instant per-applicant SHAP explanations' },
      { title: 'Multi-Modal Fake News & Deepfake Audio-Video Forensics Detector', stack: 'PyTorch, Wav2Vec2, EfficientNet', cost: 0, weeks: 9, tags: ['Media Forensics', 'Deepfake'], novelty: 'Lip-sync phoneme-viseme cross-modal inconsistency detector.', metric: '94.9% detection accuracy on FaceForensics++ & ASVspoof' },
      { title: 'Active Learning Annotation Pipeline Reducing Labeling Cost by 65%', stack: 'PyTorch, modAL, Label Studio API', cost: 0, weeks: 7, tags: ['Data-Centric AI', 'Active Learning'], novelty: 'BALD Bayesian uncertainty + core-set diversity sampling for medical/industrial datasets.', metric: 'Matches 100% supervised accuracy using only 35% labels' },
      { title: 'Demand Forecasting & Multi-Echelon Inventory Optimizer', stack: 'Prophet, PyTorch, OR-Tools MILP', cost: 0, weeks: 8, tags: ['Supply Chain', 'Optimization'], novelty: 'Quantile demand forecast directly coupled with stochastic safety-stock MILP solver.', metric: '19% reduction in stockouts and holding cost' },
    ],
  },
  {
    stream: 'ECE',
    topics: [
      { title: 'RISC-V RV32I Pipelined Processor with Branch Predictor on FPGA', stack: 'SystemVerilog, Vivado, Artix-7 FPGA', cost: 8500, weeks: 11, tags: ['VLSI', 'RISC-V', 'FPGA'], novelty: '2-bit saturating GShare branch predictor and forwarding unit eliminating load-use stalls.', metric: '115 MHz timing closure with 1.24 CPI on CoreMark' },
      { title: '5G NR PRACH Zadoff-Chu Preamble Detector & Timing Estimator', stack: 'MATLAB 5G Toolbox, C++, Zynq SoC', cost: 0, weeks: 9, tags: ['5G NR', 'Wireless', 'DSP'], novelty: 'Adaptive CFAR noise-floor thresholding under high-Doppler 350 km/h vehicular channels.', metric: '99.2% detection probability at -14 dB SNR' },
      { title: 'LoRaWAN Solar-Powered Precision Soil & Microclimate Mesh Node', stack: 'STM32WL, SX1262, LiFePO4, KiCad', cost: 4200, weeks: 8, tags: ['IoT', 'LoRaWAN', 'Embedded C'], novelty: 'Sub-15 µA deep-sleep duty cycling achieving 5+ year autonomous field operation.', metric: '4.8 km rural NLOS range with 99.6% packet delivery' },
      { title: 'STM32 FOC Brushless DC Motor Controller with Sensorless Observer', stack: 'STM32G4, DRV8302, FreeRTOS, C', cost: 5800, weeks: 10, tags: ['Motor Control', 'STM32', 'Firmware'], novelty: 'Sliding-mode back-EMF observer eliminating Hall-effect sensors down to 120 RPM.', metric: '20 kHz current loop with < 2.5% torque ripple' },
      { title: 'ESP32-S3 Edge TinyML Predictive Vibration & Bearing Fault Monitor', stack: 'ESP32-S3, ADXL345 SPI, TFLite Micro', cost: 2400, weeks: 8, tags: ['Embedded AI', 'ESP32-S3', 'Condition Monitoring'], novelty: 'On-chip 1024-point CMSIS-DSP FFT + INT8 autoencoder detecting inner-race wear early.', metric: '97.3% fault classification at 110 mW power draw' },
      { title: 'AXI4-Stream Hardware AES-256-GCM Cryptographic Accelerator', stack: 'Verilog, Verilator, SymbiYosys, FPGA', cost: 6500, weeks: 10, tags: ['VLSI Security', 'Verilog', 'Crypto'], novelty: 'Pipelined Galois-field multiplier achieving 1 block per clock cycle throughput.', metric: '12.8 Gbps authenticated encryption at 100 MHz' },
      { title: 'Software-Defined Radio (SDR) ADS-B Aircraft Telemetry Receiver', stack: 'RTL-SDR / PlutoSDR, GNU Radio, C++', cost: 3500, weeks: 8, tags: ['SDR', 'RF', 'Signal Processing'], novelty: 'Matched-filter Mode-S preamble correlator tracking aircraft up to 280 km range.', metric: 'Decodes 1090 MHz frames at -92 dBm sensitivity' },
      { title: 'CAN-FD Automotive Gateway with Intrusion Detection Firewall', stack: 'STM32H7, MCP2562FD, FreeRTOS, C', cost: 4600, weeks: 9, tags: ['Automotive', 'CAN-FD', 'Embedded Security'], novelty: 'Clock-skew ECU fingerprinting + frame inter-arrival anomaly blocker.', metric: 'Sub-180 µs frame routing with 99.8% spoofing block' },
      { title: 'FMCW 24 GHz mmWave Radar Non-Contact Vital Sign & Fall Sensor', stack: 'Infineon BGT24, ESP32-S3, Python DSP', cost: 6900, weeks: 10, tags: ['mmWave Radar', 'DSP', 'Healthcare'], novelty: 'Phase-unwrapped Arctan demodulation separating respiration and heartbeat harmonics.', metric: '±1.8 BPM heart rate accuracy at 1.5 m distance' },
      { title: 'UVM Verification Environment for APB/AXI4-Lite SoC Peripherals', stack: 'SystemVerilog, UVM, Verilator/Questa', cost: 0, weeks: 9, tags: ['DV', 'UVM', 'ASIC Verification'], novelty: 'Constrained-random sequence generator with functional coverage closure assertions.', metric: '100% functional & branch coverage across 48 test scenarios' },
      { title: 'Ultra-Low-Power BLE 5.3 Asset Tracker with Indoor AoA Localization', stack: 'nRF52833, Zephyr RTOS, C', cost: 3800, weeks: 9, tags: ['BLE 5.3', 'Zephyr RTOS', 'RF'], novelty: 'Constant Tone Extension (CTE) antenna-array phase-difference angle estimation.', metric: '0.45 m indoor positioning accuracy' },
      { title: 'FPGA Real-Time Sobel & Canny Edge Detection HDMI Pipeline', stack: 'Verilog, PYNQ-Z2, AXI-VDMA', cost: 9500, weeks: 9, tags: ['FPGA Vision', 'Verilog', 'HDMI'], novelty: 'Line-buffer streaming architecture processing 1080p60 video without external frame buffer.', metric: '16.6 ms deterministic latency at 60 FPS' },
      { title: '4-Layer Custom PCB High-Speed USB-C PD & LiPo Power Profiler', stack: 'KiCad 8, STM32G0, INA228, USB-PD', cost: 3600, weeks: 9, tags: ['PCB Design', 'Hardware', 'Instrumentation'], novelty: 'Auto-ranging current shunt capturing 1 µA sleep to 3 A burst transients seamlessly.', metric: '20-bit resolution at 50 kSPS over USB-CDC' },
      { title: 'Acoustic Gunshot & Chainsaw Poaching Detector with Edge Triangulation', stack: 'STM32, I2S MEMS Mic Array, LoRa', cost: 4100, weeks: 8, tags: ['Acoustics', 'DSP', 'Conservation'], novelty: 'GCC-PHAT time-difference-of-arrival bearing estimation across 4 MEMS microphones.', metric: '±3.2° azimuth accuracy at 400 m range' },
      { title: 'RISC-V Custom SIMD Instruction Extension for Matrix Multiplication', stack: 'SystemVerilog, GCC Binutils, Spike Sim', cost: 0, weeks: 10, tags: ['Computer Architecture', 'RISC-V'], novelty: 'Custom 4x8-bit MAC instruction accelerating quantized neural network layers.', metric: '3.6x cycle count reduction on GEMM kernels' },
      { title: 'NB-IoT Smart Water & Gas Flow Meter with Tamper Detection', stack: 'SIM7080G, MSP430, Ultrasonic Transducer', cost: 4900, weeks: 8, tags: ['NB-IoT', 'Smart Metering', 'Low Power'], novelty: 'Time-of-flight ultrasonic flow measurement with CoAP/DTLS encrypted telemetry.', metric: '±1.2% flow accuracy with 7-year battery budget' },
      { title: 'Digital Pre-Distortion (DPD) Linearizer for RF Power Amplifiers', stack: 'MATLAB, GNU Radio, ADALM-Pluto SDR', cost: 11000, weeks: 10, tags: ['RF Engineering', 'Wireless', 'DSP'], novelty: 'Memory polynomial indirect learning architecture suppressing adjacent-channel leakage.', metric: '18 dB ACPR improvement on 64-QAM OFDM' },
      { title: 'FreeRTOS Multi-Sensor Autonomous Rover Telemetry & Failsafe Controller', stack: 'STM32F4, MPU6050, GPS, NRF24L01', cost: 4800, weeks: 8, tags: ['FreeRTOS', 'Robotics', 'Embedded'], novelty: 'Hardware watchdog + dual-bus EKF sensor fusion preventing runaway actuator states.', metric: '200 Hz deterministic attitude loop with < 0.5 ms jitter' },
      { title: 'ASIC Physical Design Floorplan-to-GDSII of 32-Bit MAC Unit', stack: 'OpenLane, SkyWater 130nm PDK, Magic', cost: 0, weeks: 9, tags: ['ASIC', 'OpenLane', 'Physical Design'], novelty: 'Booth-encoded Wallace tree multiplier optimized for DRC/LVS clean 130nm tapeout.', metric: 'Zero DRC/LVS violations at 160 MHz corner' },
      { title: 'Optical Visible Light Communication (Li-Fi) High-Speed Data Link', stack: 'STM32, High-Speed LED Driver, PIN Photodiode', cost: 3200, weeks: 8, tags: ['Li-Fi', 'Optical Comms', 'Embedded'], novelty: 'OOK/4-PPM Manchester-encoded optical transceiver immune to ambient 100 Hz flicker.', metric: '2.4 Mbps error-free link over 3.5 m indoor span' },
      { title: 'Matter-over-Thread Smart Home Edge Border Router', stack: 'ESP32-H2, ESP32-S3, OpenThread, MQTT', cost: 2900, weeks: 8, tags: ['Matter', 'Thread', 'IoT'], novelty: 'Self-healing IPv6 mesh bridge with local Matter commissioning and TLS security.', metric: '< 28 ms local actuation latency without cloud' },
      { title: 'I2S Digital Active Noise Cancellation (ANC) Headphones Prototype', stack: 'STM32H7, Dual MEMS Mics, TLV320AIC3204', cost: 5200, weeks: 9, tags: ['Audio DSP', 'ANC', 'STM32'], novelty: 'Filtered-X LMS adaptive feed-forward + feedback hybrid noise cancellation.', metric: '24 dB broadband attenuation across 80–900 Hz' },
      { title: 'UWB (Ultra-Wideband) Centimeter-Accurate Warehouse Drone Anchor', stack: 'DW3000 UWB, ESP32-S3, Python EKF', cost: 6400, weeks: 9, tags: ['UWB', 'Localization', 'RF'], novelty: 'Double-sided two-way ranging eliminating clock-drift errors across 4 anchors.', metric: '±9 cm 3D indoor tracking accuracy' },
      { title: 'FPGA Hardware Neural Network Accelerator for MNIST/CIFAR-10', stack: 'Verilog, HLS, Zynq-7000', cost: 9200, weeks: 10, tags: ['FPGA', 'Hardware AI', 'Verilog'], novelty: 'Systolic PE array with on-chip BRAM weight ping-pong buffering.', metric: '1,450 images/sec at 1.9 W total board power' },
      { title: 'Modbus-RTU to Secure MQTT-TLS Industrial PLC Edge Gateway', stack: 'ESP32, MAX485, FreeRTOS, Mosquitto', cost: 2300, weeks: 7, tags: ['Industrial IoT', 'Modbus', 'RS485'], novelty: 'Store-and-forward flash ring buffer preventing SCADA data loss during WAN outages.', metric: 'Zero data loss across 12-hour network disconnect' },
    ],
  },
  {
    stream: 'IT',
    topics: [
      { title: 'Zero-Trust Identity-Aware Microservices Proxy with SPIFFE/SPIRE', stack: 'Go, Envoy, SPIRE, Kubernetes', cost: 0, weeks: 9, tags: ['Zero-Trust', 'Cybersecurity', 'Cloud'], novelty: 'Short-lived X.509 SVID workload certificates rotating automatically every 15 minutes.', metric: 'Eliminates static API keys with < 1.2 ms mTLS overhead' },
      { title: 'Automated Purple-Team MITRE ATT&CK Breach & Detection Simulator', stack: 'Python, Atomic Red Team, Wazuh SIEM', cost: 0, weeks: 8, tags: ['SOC', 'MITRE ATT&CK', 'SecOps'], novelty: 'Automated adversary emulation mapped directly to Sigma detection rule coverage gaps.', metric: 'Evaluates 65 ATT&CK techniques in 12 minutes' },
      { title: 'GitOps Multi-Cluster Kubernetes Disaster Recovery & Chaos Platform', stack: 'ArgoCD, Terraform, Velero, K3s', cost: 0, weeks: 9, tags: ['DevOps', 'Kubernetes', 'GitOps'], novelty: 'Declarative cluster failover restoring stateful workloads across regions automatically.', metric: 'Full cluster RPO < 60 s and RTO < 3.5 minutes' },
      { title: 'AI-Powered Web Application Firewall (WAF) & API Schema Enforcer', stack: 'Go, OpenAPI 3.1, Redis, Docker', cost: 0, weeks: 8, tags: ['AppSec', 'WAF', 'API Security'], novelty: 'Strict OpenAPI grammar validation + BOLA/IDOR session behavioral anomaly detection.', metric: 'Blocks 99.1% OWASP API Top-10 attacks at 18k RPS' },
      { title: 'SBOM & Container Image Vulnerability Attestation CI/CD Pipeline', stack: 'GitHub Actions, Syft, Grype, Cosign', cost: 0, weeks: 7, tags: ['DevSecOps', 'Supply Chain', 'CI/CD'], novelty: 'Cryptographic SLSA Level-3 provenance signing blocking unsigned images in admission controller.', metric: 'Zero unverified container deployments in cluster' },
      { title: 'Enterprise Single Sign-On (OIDC/OAuth2 + WebAuthn Passkey) Server', stack: 'TypeScript, Node.js, PostgreSQL, WebAuthn', cost: 0, weeks: 8, tags: ['IAM', 'Passkeys', 'Security'], novelty: 'Phishing-resistant FIDO2 hardware biometric authentication with PKCE token rotation.', metric: 'Sub-80 ms token introspection at 10k concurrent users' },
      { title: 'Cloud FinOps Kubernetes Right-Sizing & Idle Resource Optimizer', stack: 'Go, Prometheus, Kubernetes Metrics API', cost: 0, weeks: 8, tags: ['FinOps', 'Cloud Engineering'], novelty: 'p95 historical CPU/RAM quantile recommender generating automated VPA pull requests.', metric: '34% reduction in cloud compute spend' },
      { title: 'Deceptive Honeypot & Threat Intelligence Telemetry Mesh', stack: 'Python, Cowrie, Suricata, ELK Stack', cost: 0, weeks: 8, tags: ['Threat Intel', 'Network Security'], novelty: 'Automated IOC extraction pushing attacker IPs and SSH TTPs to firewall blocklists.', metric: 'Captures & classifies 1,200+ daily brute-force probes' },
      { title: 'Multi-Region Terraform Infrastructure-as-Code Policy-as-Code Engine', stack: 'Terraform, Open Policy Agent (Rego), AWS/GCP', cost: 0, weeks: 7, tags: ['IaC', 'OPA', 'Cloud Governance'], novelty: 'Pre-apply Rego guardrails blocking public S3 buckets and unencrypted RDS instances.', metric: '100% CIS benchmark compliance before cloud provisioning' },
      { title: 'Encrypted Peer-to-Peer WireGuard Mesh VPN Orchestrator', stack: 'Go, WireGuard, SQLite, gRPC', cost: 0, weeks: 8, tags: ['Networking', 'WireGuard', 'VPN'], novelty: 'NAT hole-punching coordination server with automatic key rotation and ACL tags.', metric: '940 Mbps line-rate encrypted tunnel throughput' },
      { title: 'Real-Time Phishing URL & Brand Impersonation Scanner', stack: 'Python, Playwright, LightGBM, FastAPI', cost: 0, weeks: 7, tags: ['Cybersecurity', 'Phishing Detection'], novelty: 'DOM visual-hash + SSL certificate transparency log anomaly classifier.', metric: '97.6% phishing detection accuracy in < 350 ms' },
      { title: 'Distributed OpenTelemetry APM & Log Correlation Platform', stack: 'OpenTelemetry, ClickHouse, Grafana, Go', cost: 0, weeks: 8, tags: ['Observability', 'ClickHouse', 'SRE'], novelty: 'Columnar ClickHouse trace storage achieving 12x compression over Elasticsearch.', metric: 'Queries 100M spans in < 400 ms' },
      { title: 'Automated Secrets Rotation & Vault Operator for Hybrid Cloud', stack: 'HashiCorp Vault, Go, Kubernetes', cost: 0, weeks: 7, tags: ['Secrets Management', 'DevSecOps'], novelty: 'Dynamic PostgreSQL & AWS IAM credentials leased per pod with zero downtime reload.', metric: 'Zero long-lived static secrets in Git or env vars' },
      { title: 'BGP Route Hijack & RPKI Prefix Validation Monitor', stack: 'Python, RIPE RIS Live, BGPStream', cost: 0, weeks: 8, tags: ['Network Engineering', 'BGP', 'Routing'], novelty: 'Real-time ASN path anomaly alerting for Indian enterprise IPv4/IPv6 prefixes.', metric: 'Detects unauthorized origin ASN announcements in < 8 s' },
      { title: 'Multi-Tenant SaaS RBAC & Attribute-Based Access Control Engine', stack: 'Go, Zanzibar Tuple Graph, PostgreSQL', cost: 0, weeks: 8, tags: ['Backend', 'Authorization', 'SaaS'], novelty: 'Google Zanzibar-inspired relationship-based permission graph with recursive caching.', metric: '< 2.5 ms permission check latency at 50k QPS' },
      { title: 'Self-Service Internal Developer Platform (IDP) Portal', stack: 'Next.js, Backstage API, GitHub, Docker', cost: 0, weeks: 8, tags: ['Platform Engineering', 'DevOps'], novelty: 'Golden-path service templates provisioning repo, CI/CD, and observability in 90 seconds.', metric: 'Cuts new microservice setup from 3 days to 2 minutes' },
      { title: 'Ransomware Canary File & Behavioral Encryption Blocker', stack: 'Rust, Windows Minifilter / Linux fanotify', cost: 0, weeks: 9, tags: ['Endpoint Security', 'Ransomware'], novelty: 'Shannon-entropy write-burst detector suspending malicious PIDs before volume encryption.', metric: 'Halts simulated ransomware after < 4 decoy files' },
      { title: 'Automated Accessibility (WCAG 2.2) & Core Web Vitals CI Auditor', stack: 'Node.js, Playwright, Axe-Core, Lighthouse', cost: 0, weeks: 6, tags: ['Web Engineering', 'QA Automation'], novelty: 'PR-blocking regression gate checking contrast, ARIA semantics, and INP/LCP budgets.', metric: '100% automated WCAG AA enforcement on every commit' },
      { title: 'DNS-over-HTTPS (DoH) Pi-Hole Threat & Malware Sinkhole', stack: 'Go, CoreDNS, Bloom Filter, Docker', cost: 0, weeks: 7, tags: ['DNS Security', 'Networking'], novelty: 'DGA (Domain Generation Algorithm) lexical entropy classifier blocking C2 callbacks.', metric: '95.4% DGA malware domain block rate at < 1 ms overhead' },
      { title: 'Immutable Audit Log Ledger with Merkle-Tree Tamper Proofs', stack: 'Go, PostgreSQL, SHA-256 Merkle Trees', cost: 0, weeks: 7, tags: ['Compliance', 'Security', 'Backend'], novelty: 'Cryptographic inclusion proofs verifying enterprise compliance logs remain unaltered.', metric: 'Verifies 1M audit records in < 15 ms' },
      { title: 'Serverless Webhook Delivery & Dead-Letter Replay Engine', stack: 'Go, Redis Streams, PostgreSQL', cost: 0, weeks: 7, tags: ['Distributed Systems', 'APIs'], novelty: 'HMAC-SHA256 signed exponential-backoff dispatcher with per-tenant circuit breakers.', metric: '99.99% delivery reliability under endpoint outages' },
      { title: 'Automated Database Schema Migration & Zero-Downtime Rollback Tool', stack: 'Go, PostgreSQL, AST SQL Parser', cost: 0, weeks: 7, tags: ['Database Ops', 'DevOps'], novelty: 'Expand-and-contract DDL linter blocking table-locking ALTER statements in CI.', metric: 'Zero production table-lock incidents' },
      { title: 'Cloud-Native Video Conferencing SFU Server with Simulcast', stack: 'Go, Pion WebRTC, Opus/VP9', cost: 0, weeks: 9, tags: ['WebRTC', 'Real-Time', 'Networking'], novelty: 'Receiver-side TWCC bandwidth estimation dynamically switching spatial video layers.', metric: 'Supports 100-participant rooms on 4 vCPUs' },
      { title: 'Containerized Malware Sandbox with Automated YARA Rule Generator', stack: 'Python, QEMU/KVM, Volatility, YARA', cost: 0, weeks: 9, tags: ['Malware Analysis', 'Forensics'], novelty: 'Memory-dump string and API-call clustering synthesizing high-precision YARA signatures.', metric: 'Generates verified YARA rules in < 45 seconds' },
      { title: 'Federated Campus Wi-Fi 802.1X RADIUS & Captive Portal Controller', stack: 'FreeRADIUS, Go, PostgreSQL, Docker', cost: 0, weeks: 7, tags: ['Enterprise Networking', 'RADIUS'], novelty: 'VLAN-assigned WPA2/WPA3-Enterprise authentication with automated device onboarding.', metric: 'Handles 5,000+ concurrent campus client sessions' },
    ],
  },
  {
    stream: 'EEE',
    topics: [
      { title: 'Active Cell-Balancing LiFePO4 EV Battery Management System (BMS)', stack: 'STM32F4, BQ76952, Isolated CAN, KiCad', cost: 6800, weeks: 10, tags: ['EV', 'BMS', 'Power Electronics'], novelty: 'Switched-inductor bidirectional active balancing + Extended Kalman Filter SoC/SoH estimator.', metric: 'SoC estimation error < 1.8% across 0°C–50°C' },
      { title: 'GaN-Based 1 kW Bidirectional Totem-Pole PFC & EV Onboard Charger', stack: 'STM32G4, GaN FETs, PLECS/LTspice', cost: 8900, weeks: 11, tags: ['GaN', 'EV Charger', 'Power Electronics'], novelty: '100 kHz critical-conduction-mode GaN switching achieving > 97.5% efficiency.', metric: 'Power factor 0.996 with THD < 3.2%' },
      { title: 'Hybrid Solar-Wind DC Microgrid with Perturb-Observe & ANN MPPT', stack: 'MATLAB Simulink, DSP TMS320F28379D', cost: 7500, weeks: 10, tags: ['Smart Grid', 'MPPT', 'Renewables'], novelty: 'Neural-network global MPPT tracking true peak power under partial shading conditions.', metric: '99.4% MPPT efficiency with < 40 ms tracking settle time' },
      { title: 'IEC 61850 Smart Substation Overcurrent & Arc-Flash Relay', stack: 'STM32H7, Current Transformers, Python', cost: 5400, weeks: 9, tags: ['Power Systems', 'Protection', 'IEC 61850'], novelty: 'GOOSE multicast trip messaging combined with optical + di/dt arc-flash detection.', metric: 'Sub-8 ms breaker trip time (0.4 cycles at 50 Hz)' },
      { title: 'Single-Phase Shunt Active Power Filter for Harmonic Mitigation', stack: 'TMS320F28335 DSP, IGBT Inverter, Hall Sensors', cost: 7800, weeks: 10, tags: ['Power Quality', 'Active Filter', 'DSP'], novelty: 'Synchronous reference frame (d-q) harmonic extraction neutralizing non-linear loads.', metric: 'Reduces grid current THD from 28.4% to 3.6%' },
      { title: 'Wireless Inductive EV Charging Pad with Misalignment Compensation', stack: 'STM32, LCC-LCC Compensation, ANSYS Maxwell', cost: 6900, weeks: 10, tags: ['Wireless Power', 'EV', 'Magnetics'], novelty: 'Double-D quadrature coil topology maintaining power transfer under 15 cm lateral offset.', metric: '89.5% DC-to-DC efficiency across 12 cm air gap' },
      { title: 'Non-Intrusive Appliance Load Monitoring (NILM) Smart Energy Meter', stack: 'ESP32-S3, ADE9153A, TinyML CNN', cost: 2800, weeks: 8, tags: ['Smart Meter', 'NILM', 'Energy AI'], novelty: 'High-frequency V-I trajectory signature disaggregating individual home appliances from main meter.', metric: '92.8% appliance disaggregation F1-score' },
      { title: 'Three-Phase Grid-Tied Inverter with Virtual Synchronous Generator (VSG)', stack: 'MATLAB Simulink, dSPACE / STM32G4', cost: 7200, weeks: 10, tags: ['Grid Inverter', 'VSG', 'Renewables'], novelty: 'Emulated rotor inertia and droop damping stabilizing weak low-inertia grids.', metric: '45% reduction in RoCoF during 30% step load change' },
      { title: 'Ultrasonic & Dissolved-Gas Transformer Oil Fault Early-Warning Node', stack: 'STM32, MQ/H2 Gas Sensor, LoRaWAN', cost: 4300, weeks: 8, tags: ['Transformers', 'Condition Monitoring'], novelty: 'Duval Triangle dissolved-gas ratio classifier paired with partial-discharge acoustic pickup.', metric: 'Detects incipient arcing 72+ hours before relay trip' },
      { title: 'Solid-State DC Circuit Breaker with SiC MOSFET & MOV Snubber', stack: 'SiC MOSFET, Gate Driver, Rogowski Coil', cost: 6200, weeks: 9, tags: ['DC Grid', 'SiC', 'Protection'], novelty: 'Ultra-fast di/dt short-circuit interruption for 400 V DC microgrids without mechanical arcing.', metric: 'Fault current cleared in 4.2 microseconds' },
      { title: 'Switched Reluctance Motor (SRM) Drive with Torque-Ripple Minimization', stack: 'STM32G4, Asymmetric Bridge Converter', cost: 6500, weeks: 10, tags: ['EV Motors', 'SRM', 'Drives'], novelty: 'Rare-earth-free motor drive using direct instantaneous torque control (DITC).', metric: '52% reduction in low-speed acoustic noise & ripple' },
      { title: 'V2G (Vehicle-to-Grid) Bidirectional Smart Charger & Peak Shaving Controller', stack: 'ESP32, OCPP 1.6J, Bidirectional Converter', cost: 6400, weeks: 9, tags: ['V2G', 'EV Charging', 'OCPP'], novelty: 'Time-of-use tariff optimizer dispatching EV battery power back to building loads at peak hours.', metric: '26% reduction in commercial peak demand charges' },
      { title: 'Dual-Axis Solar Tracker with Predictive Cloud-Cover & Wind Stow', stack: 'STM32, Linear Actuators, Pyranometer', cost: 5100, weeks: 8, tags: ['Solar Energy', 'Control Systems'], novelty: 'Astronomical ephemeris + diffuse-irradiance fallback stowing flat when sky is overcast.', metric: '29% higher daily kWh yield vs fixed-tilt array' },
      { title: 'Dynamic Voltage Restorer (DVR) for Sensitive Industrial Load Sag Ride-Through', stack: 'MATLAB Simulink, VSI, Series Transformer', cost: 6800, weeks: 9, tags: ['Power Quality', 'DVR', 'Control'], novelty: 'In-phase voltage injection compensating 50% three-phase voltage sags within 2 ms.', metric: 'Maintains load voltage within ±1.5% of nominal' },
      { title: 'High-Voltage Insulator Leakage Current & Flashover Predictor', stack: 'STM32, Rogowski Sensor, LoRaWAN', cost: 3900, weeks: 8, tags: ['High Voltage', 'Substation IoT'], novelty: '3rd/5th harmonic leakage current ratio tracking coastal salt-fog pollution buildup.', metric: '94% flashover risk prediction accuracy' },
      { title: 'Piezoelectric & Electromagnetic Hybrid Vibration Energy Harvester', stack: 'PZT Bimorph, LTC3588, Supercapacitor', cost: 2600, weeks: 8, tags: ['Energy Harvesting', 'Sensors'], novelty: 'Synchronized switch harvesting on inductor (SSHI) boosting power extraction from 50 Hz motors.', metric: 'Generates 4.8 mW continuous power at 0.5 g vibration' },
      { title: 'Multi-Level Cascaded H-Bridge Inverter with Selective Harmonic Elimination', stack: 'FPGA / STM32, 7-Level H-Bridge', cost: 7400, weeks: 10, tags: ['Multilevel Inverter', 'SHE-PWM'], novelty: 'Newton-Raphson switching-angle solver eliminating 5th, 7th, 11th, and 13th harmonics.', metric: 'Unfiltered output THD of 4.1%' },
      { title: 'Smart Streetlight Dimming & Fault Localization Mesh with Power-Line Comms', stack: 'STM32, LED Driver, LoRa/PLC', cost: 3400, weeks: 7, tags: ['Smart Grid', 'Illumination'], novelty: 'Radar motion-adaptive dimming + open/short driver telemetry across municipal feeders.', metric: '48% municipal energy savings' },
      { title: 'Synchrophasor PMU (Phasor Measurement Unit) with GPS 1PPS Disciplining', stack: 'STM32H7, u-blox GPS, 16-bit ADC', cost: 5900, weeks: 10, tags: ['PMU', 'Wide-Area Grid', 'GPS'], novelty: 'Sub-microsecond GPS-disciplined sampling computing IEEE C37.118 synchrophasors.', metric: 'Total Vector Error (TVE) < 0.35%' },
      { title: 'Induction Motor Broken Rotor Bar & Eccentricity MCSA Analyzer', stack: 'STM32F4, Split-Core CT, Python FFT', cost: 3100, weeks: 8, tags: ['Electrical Machines', 'MCSA'], novelty: 'Motor Current Signature Analysis isolating (1±2s)f supply sidebands under varying load.', metric: '96.1% fault detection accuracy without shaft sensors' },
      { title: 'Supercapacitor-Battery Hybrid Energy Storage Controller for E-Bikes', stack: 'STM32G4, Bidirectional Buck-Boost', cost: 5600, weeks: 9, tags: ['EV', 'Supercapacitor', 'Power'], novelty: 'Regenerative braking pulse capture into ultracapacitors extending Li-ion cycle life.', metric: '38% reduction in peak battery discharge C-rate' },
      { title: 'Automated Power Factor Correction (APFC) Panel with Thyristor-Switched Caps', stack: 'STM32, Zero-Cross Opto-Triacs, CT/PT', cost: 4700, weeks: 8, tags: ['APFC', 'Industrial Power'], novelty: 'Transient-free zero-voltage capacitor switching preventing inrush current spikes.', metric: 'Maintains PF between 0.98 and 0.999' },
      { title: 'Sub-Surface Underground Cable Fault Distance Locator via TDR', stack: 'STM32H7, High-Speed Comparator, Pulse Gen', cost: 3800, weeks: 8, tags: ['Power Transmission', 'TDR'], novelty: 'Time-Domain Reflectometry measuring nanosecond pulse reflections on XLPE cables.', metric: '±0.8 m fault location accuracy over 500 m cable' },
      { title: 'BLDC Ceiling Fan High-Efficiency Sensorless Sine-Wave Controller', stack: 'STM32G0, 3-Phase MOSFET Driver', cost: 2400, weeks: 7, tags: ['Energy Efficiency', 'BLDC'], novelty: '180° sinusoidal commutation eliminating magnetic hum and cutting wattage to 26 W.', metric: '64% power savings over conventional induction fan' },
      { title: 'Microgrid Islanding Detection via Active Frequency Drift & Wavelet Transform', stack: 'MATLAB Simulink, DSP TMS320', cost: 0, weeks: 8, tags: ['Smart Grid', 'Islanding', 'Protection'], novelty: 'Zero non-detection zone (NDZ) hybrid passive-active anti-islanding algorithm.', metric: 'Detects grid loss within 65 ms (IEEE 1547 compliant)' },
    ],
  },
  {
    stream: 'MECH',
    topics: [
      { title: 'ROS 2 Autonomous Mobile Robot (AMR) with LiDAR SLAM & Nav2', stack: 'Raspberry Pi 5, RPLIDAR A1, ROS 2 Jazzy', cost: 14500, weeks: 11, tags: ['Robotics', 'ROS 2', 'SLAM'], novelty: 'TEB local planner + wheel-IMU EKF odometry navigating dynamic warehouse aisles.', metric: '±3.5 cm waypoint repeatability at 0.8 m/s' },
      { title: 'Generative Topology-Optimized Drone Arm via 3D Printing & FEA', stack: 'ANSYS Mechanical, Fusion 360, Carbon-Nylon', cost: 3800, weeks: 8, tags: ['FEA', 'Additive Manufacturing', 'CAD'], novelty: 'SIMP density-based topology optimization validated with strain-gauge static load tests.', metric: '41% mass reduction while maintaining 3.2x safety factor' },
      { title: 'Phase-Change Material (PCM) & Microchannel EV Battery Cold Plate', stack: 'ANSYS Fluent CFD, Aluminum, Paraffin PCM', cost: 5200, weeks: 9, tags: ['Thermal Engineering', 'CFD', 'EV'], novelty: 'Bionic serpentine microchannels + composite graphite-PCM buffering 3C fast-charge heat.', metric: 'Max cell temperature kept below 38.5°C (< 2.4°C ΔT)' },
      { title: 'CNC Milling Chatter & Tool-Wear Digital Twin via Spindle Acoustics', stack: 'STM32, MEMS Mic, Python, Three.js', cost: 3900, weeks: 9, tags: ['Digital Twin', 'Manufacturing', 'CNC'], novelty: 'Wavelet packet energy + live 3D G-code playback predicting flank wear VB > 0.3 mm.', metric: '94.6% tool-wear state accuracy in real time' },
      { title: '4-DOF Soft Pneumatic Continuum Gripper for Fragile Agri-Produce', stack: 'Silicone EcoFlex, Mini Solenoid Valves, ESP32', cost: 4600, weeks: 9, tags: ['Soft Robotics', 'Mechatronics'], novelty: 'Fiber-reinforced bending chambers with flex-sensor proprioceptive force estimation.', metric: 'Grasps tomatoes/eggs without bruising at 0.4–2.5 N' },
      { title: 'Savonius-Darrieus Hybrid Vertical Axis Wind Turbine (VAWT) Rotor', stack: 'ANSYS Fluent, PETG 3D Print, Wind Tunnel', cost: 4800, weeks: 9, tags: ['Fluid Mechanics', 'CFD', 'Renewables'], novelty: 'Helical Darrieus outer blades paired with inner Savonius starter for self-starting at 2.2 m/s.', metric: '27% higher Cp across 3–9 m/s urban wind speeds' },
      { title: '6-DOF Stewart Platform Parallel Manipulator for Flight/Vibration Sim', stack: 'Arduino Mega, 6x Linear Actuators, Kinematics', cost: 9800, weeks: 10, tags: ['Kinematics', 'Mechatronics', 'Control'], novelty: 'Closed-form inverse Jacobian trajectory generator achieving smooth 6-axis motion.', metric: '±0.4 mm positional accuracy under 12 kg payload' },
      { title: 'Friction Stir Welding (FSW) Thermal-Mechanical Simulation & Tensile Study', stack: 'ANSYS, AA6061-T6 Plates, Thermocouples', cost: 4200, weeks: 9, tags: ['Materials', 'Manufacturing', 'Welding'], novelty: 'Tapered threaded pin profile optimizing stir-zone grain refinement and joint efficiency.', metric: '88.4% base-metal ultimate tensile strength' },
      { title: 'Regenerative Magnetorheological (MR) Semi-Active Vehicle Damper', stack: 'MR Fluid, Electromagnet Coil, STM32, IMU', cost: 7200, weeks: 10, tags: ['Automotive', 'Vibrations', 'Smart Materials'], novelty: 'Skyhook + Groundhook hybrid control modulating damping viscosity in < 8 ms.', metric: '36% reduction in sprung-mass RMS vertical acceleration' },
      { title: 'Solar Desalination Humidification-Dehumidification (HDH) Still', stack: 'Aluminum Absorber, Wick, Arduino Sensors', cost: 4500, weeks: 8, tags: ['Thermodynamics', 'Water Tech'], novelty: 'Multi-stage latent heat recovery condenser doubling freshwater distillate yield.', metric: '7.4 L/m²/day distillate output (GOR 2.1)' },
      { title: 'Automated Vision-Guided Delta Pick-and-Place Sorting Robot', stack: 'ESP32, NEMA 17 Steppers, OpenCV Camera', cost: 8600, weeks: 10, tags: ['Industrial Automation', 'Robotics'], novelty: 'Conveyor-tracking inverse kinematics sorting 45 parts/min by color and geometry.', metric: '98.5% pick accuracy at 45 cycles/min' },
      { title: 'Bio-Inspired Shark-Skin Riblet Surface for Pipe Drag Reduction', stack: 'ANSYS Fluent LES, Resin 3D Print, Flow Loop', cost: 3600, weeks: 8, tags: ['Fluid Dynamics', 'Biomimetics'], novelty: 'Micro-grooved riblet liners suppressing cross-flow turbulent vortex bursts.', metric: '8.7% pumping pressure-drop reduction' },
      { title: 'Automated Wire-Arc Additive Manufacturing (WAAM) Bead Geometry Controller', stack: 'MIG Welder Interface, Laser Line Sensor, Python', cost: 6500, weeks: 10, tags: ['3D Printing', 'Metal AM', 'Control'], novelty: 'Closed-loop travel-speed modulation maintaining uniform layer height across overhangs.', metric: '±0.18 mm layer height consistency' },
      { title: 'Two-Phase Closed Thermosyphon Heat Pipe for 250W CPU/IGBT Cooling', stack: 'Copper Tube, Sintered Wick, Vacuum Fill', cost: 3400, weeks: 8, tags: ['Heat Transfer', 'Electronics Cooling'], novelty: 'Hybrid nanofluid working medium lowering evaporator-to-condenser thermal resistance.', metric: 'Thermal resistance of 0.085 °C/W at 250 W' },
      { title: 'Autonomous Solar-Panel Dry Cleaning & Micro-Crack Inspection Bot', stack: 'ESP32, Microfiber Roller, N20 Gear Motors', cost: 4900, weeks: 8, tags: ['Mechatronics', 'Solar O&M'], novelty: 'Frameless edge-detection sensors enabling waterless night-time dust removal.', metric: 'Restores 14.2% lost PV output on dusty arrays' },
      { title: 'Triply Periodic Minimal Surface (TPMS) Gyroid Heat Exchanger Core', stack: 'nTop/MATLAB, Resin/Metal Print, CFD', cost: 4400, weeks: 9, tags: ['Heat Exchangers', 'TPMS', 'CFD'], novelty: 'Interpenetrating gyroid channels maximizing surface-area-to-volume heat transfer.', metric: '2.3x higher Nusselt number than shell-and-tube baseline' },
      { title: 'Exoskeleton Assistive Knee Joint with Series Elastic Actuator (SEA)', stack: 'BLDC Motor, Die Springs, STM32, IMU', cost: 8800, weeks: 11, tags: ['Biomechanics', 'Wearable Robotics'], novelty: 'Gait-phase adaptive impedance torque reducing quadriceps EMG effort during stair climb.', metric: '23% reduction in metabolic/EMG effort' },
      { title: 'Acoustic Metamaterial Helmholtz Resonator Panel for Machinery Noise', stack: '3D Printed ABS, Impedance Tube, MEMS Mic', cost: 2800, weeks: 8, tags: ['Acoustics', 'Metamaterials'], novelty: 'Sub-wavelength coiled-cavity unit cells attenuating low-frequency compressor hum.', metric: '> 22 dB transmission loss across 250–650 Hz' },
      { title: 'Automated Vision-Based Weld Seam & Porosity Quality Inspector', stack: 'Raspberry Pi, Macro Camera, PyTorch', cost: 3700, weeks: 8, tags: ['Quality Control', 'NDT', 'Vision'], novelty: 'Laser-structured-light profilometry measuring bead undercut and surface porosity.', metric: '96.2% defect detection accuracy vs manual gauge' },
      { title: 'Waste-Heat Organic Rankine Cycle (ORC) Scroll Expander Model', stack: 'MATLAB/CoolProp, Thermoelectric Test Rig', cost: 4100, weeks: 8, tags: ['Thermodynamics', 'Waste Heat'], novelty: 'Low-GWP R1233zd(E) working fluid recovering 140°C industrial exhaust heat.', metric: '11.8% net thermal efficiency at 140°C source' },
      { title: 'Self-Balancing Two-Wheeled Inverted Pendulum Delivery Bot', stack: 'STM32, MPU6050, Encoded DC Motors, LQR', cost: 4600, weeks: 8, tags: ['Control Systems', 'LQR', 'Robotics'], novelty: 'Full-state Linear Quadratic Regulator (LQR) stabilizing payload shifts on 12° inclines.', metric: 'Pitch angle recovery < 0.35 s after impulse push' },
      { title: 'Natural Fiber (Banana/Kenaf) Bio-Composite Automotive Interior Panel', stack: 'Epoxy Resin, Vacuum Bagging, UTM Tester', cost: 3500, weeks: 8, tags: ['Composites', 'Materials'], novelty: 'Alkali-treated woven natural fiber reinforcement replacing glass-fiber door trims.', metric: '31% lighter with 68 MPa flexural strength' },
      { title: 'Pneumatic Precision Seed-Metering & Fertilizer Applicator Mechanism', stack: '12V Blower, Stepper Metering Disc, CAD', cost: 4700, weeks: 8, tags: ['Agri-Machinery', 'Design'], novelty: 'Vacuum-drum singulation eliminating double-seeding across varying seed sizes.', metric: '96.8% single-seed placement accuracy' },
      { title: 'Magnetic Gearboxes: Contactless Coaxial Torque Transmission Prototype', stack: 'N52 Neodymium Magnets, 3D Printed Rotor', cost: 5300, weeks: 9, tags: ['Machine Design', 'Magnetics'], novelty: '1:5.5 flux-modulated magnetic gear with inherent overload slip protection and zero lubrication.', metric: '94% mechanical efficiency without gear teeth wear' },
      { title: 'Automated Coordinate Measuring & 3D Laser Turntable Scanner', stack: 'Arduino, Line Laser, Stepper, Open3D', cost: 3300, weeks: 8, tags: ['Metrology', 'Reverse Engineering'], novelty: 'Sub-pixel laser-stripe triangulation reconstructing STL meshes of machined parts.', metric: '±0.12 mm dimensional reconstruction accuracy' },
    ],
  },
  {
    stream: 'AERO',
    topics: [
      { title: 'Tilt-Rotor VTOL Fixed-Wing UAV with PX4 Transition Control', stack: 'Pixhawk 6C, PX4, Carbon Frame, GPS', cost: 18500, weeks: 12, tags: ['UAV', 'VTOL', 'Flight Control'], novelty: 'Gain-scheduled quaternion attitude controller smoothing hover-to-cruise wing transition.', metric: '48-minute cruise endurance with 1.2 kg payload' },
      { title: '3U CubeSat 3-Axis Reaction Wheel ADCS Hardware-in-the-Loop Sim', stack: 'STM32H7, 3x BLDC Flywheels, BNO085 IMU', cost: 9200, weeks: 11, tags: ['CubeSat', 'Space Tech', 'ADCS'], novelty: 'Multiplicative Extended Kalman Filter (MEKF) + quaternion PD slewing on air-bearing rig.', metric: '±0.35° pointing accuracy with 30° slew in 6.5 s' },
      { title: 'Bio-Inspired Morphing Winglet for Induced Drag Reduction', stack: 'ANSYS Fluent CFD, Servo Actuated Rib', cost: 4600, weeks: 9, tags: ['Aerodynamics', 'CFD', 'Morphing Wing'], novelty: 'Flight-regime adaptive cant-angle morphing maximizing L/D across climb and cruise.', metric: '11.4% improvement in lift-to-drag ratio' },
      { title: 'Solid-Propellant / Hybrid Rocket Motor Static Thrust Test Stand', stack: 'HX711 50kg Load Cell, STM32, Python', cost: 5400, weeks: 9, tags: ['Propulsion', 'Rocketry', 'Telemetry'], novelty: '1 kSPS high-speed thrust-curve & chamber-pressure acquisition with wireless ignition interlock.', metric: '±0.15% thrust measurement linearity' },
      { title: 'GPS-Denied Visual-Inertial Odometry (VIO) Drone Navigation', stack: 'Jetson Orin Nano, Stereo Camera, PX4', cost: 16500, weeks: 11, tags: ['Autonomous Drones', 'VIO', 'Navigation'], novelty: 'Stereo feature tracking fused with PX4 EKF2 enabling indoor/canyon flight without GNSS.', metric: '< 1.1% trajectory drift over 300 m indoor loop' },
      { title: 'Supersonic Convergent-Divergent Nozzle Shock-Diamond CFD Study', stack: 'ANSYS Fluent, Mach 2.2 Nozzle Geometry', cost: 0, weeks: 8, tags: ['Compressible Flow', 'Propulsion', 'CFD'], novelty: 'Parabolic Rao contour optimization minimizing flow separation at over-expanded altitudes.', metric: '98.1% nozzle thrust efficiency' },
      { title: 'Coaxial Contra-Rotating Micro-Helicopter Swashplateless Rotor', stack: 'STM32, 2x BLDC Motors, High-Speed ESC', cost: 7400, weeks: 10, tags: ['Rotorcraft', 'Flight Mechanics'], novelty: 'Cyclic pitch modulation via high-bandwidth motor phase-advance pulsing without servos.', metric: '32% reduction in rotor-head mechanical complexity' },
      { title: 'Radar Cross-Section (RCS) Reduction via Metamaterial Absorber', stack: 'CST Studio / OpenEMS, FR4 PCB Patch', cost: 3200, weeks: 8, tags: ['Stealth', 'Electromagnetics', 'Defence'], novelty: 'Frequency-selective split-ring resonator array attenuating X-band radar reflections.', metric: '> 18 dB RCS reduction across 8.5–11.5 GHz' },
      { title: 'Autonomous Swarm Drone Formation & Collision-Free Path Planner', stack: 'ROS 2, Gazebo PX4 SITL, Python', cost: 0, weeks: 9, tags: ['Swarm Robotics', 'UAV', 'Path Planning'], novelty: 'Distributed artificial potential field + consensus velocity obstacles for 8-UAV formations.', metric: 'Zero collisions under dynamic obstacle injection' },
      { title: 'Composite Carbon-Kevlar UAV Monocoque Frame Impact & Modal Analysis', stack: 'ANSYS Composite PrepPost, Accelerometer', cost: 4400, weeks: 9, tags: ['Aerospace Structures', 'Composites'], novelty: 'Ply-angle stacking sequence tailored to push natural frequencies above motor harmonics.', metric: '46% higher torsional stiffness vs standard CFRP' },
      { title: 'LoRa / S-Band Telemetry Ground Station with Auto-Tracking Helical Antenna', stack: 'ESP32, NEMA 17 Az-El Gimbal, SX1280', cost: 5800, weeks: 9, tags: ['Satellite Ground Station', 'RF'], novelty: 'TLE orbital pass predictor + RSSI closed-loop azimuth-elevation antenna tracking.', metric: '+11 dB link margin improvement over omni antenna' },
      { title: 'Boundary-Layer Suction Active Flow Control on NACA 4412 Airfoil', stack: 'ANSYS Fluent, Micro-Blower, Pitot Array', cost: 4900, weeks: 9, tags: ['Aerodynamics', 'Flow Control'], novelty: 'Leading-edge slot suction delaying stall angle of attack from 14° to 21°.', metric: '34% increase in maximum lift coefficient (CL_max)' },
      { title: 'CanSat Atmospheric Profiling & Parachute Guided Recovery Payload', stack: 'STM32, BMP390, GPS, LoRa, Parafoil Servo', cost: 4200, weeks: 8, tags: ['CanSat', 'Avionics', 'Telemetry'], novelty: 'Steerable parafoil guidance algorithm steering descending payload toward landing target.', metric: 'Lands within 18 m radius from 1 km drop altitude' },
      { title: 'Aeroelastic Flutter Prediction & Active Piezo-Damping Wing Model', stack: 'MATLAB, ANSYS, PZT Patch, LabVIEW/Python', cost: 4500, weeks: 9, tags: ['Aeroelasticity', 'Structures'], novelty: 'Velocity-feedback piezoelectric actuation raising critical flutter speed.', metric: '24% increase in flutter boundary velocity' },
      { title: 'Hydrogen Fuel-Cell + LiPo Hybrid Powertrain Sizing for Long-Range UAV', stack: 'MATLAB Simulink, PEM FC Model, STM32', cost: 0, weeks: 8, tags: ['Green Aviation', 'Propulsion'], novelty: 'Rule-based energy management handling climb bursts on LiPo and cruise on fuel cell.', metric: '2.4x flight endurance vs battery-only UAV' },
      { title: 'Hypersonic Blunt-Body Re-Entry Aerothermal Heating Simulation', stack: 'OpenFOAM / ANSYS Fluent, Mach 6', cost: 0, weeks: 9, tags: ['Hypersonics', 'Aerothermodynamics'], novelty: 'Nose-radius optimization balancing bow-shock standoff distance and stagnation heat flux.', metric: '29% peak stagnation-point heat flux reduction' },
      { title: 'Optical Flow & LiDAR Terrain-Following Agricultural Spray Drone', stack: 'Pixhawk, TFmini LiDAR, PMW3901, ESP32', cost: 14800, weeks: 10, tags: ['Agri-Drone', 'Avionics'], novelty: 'Constant-altitude terrain contour hugging maintaining uniform droplet deposition on slopes.', metric: '±12 cm altitude hold over uneven terrain' },
      { title: 'Turbine Blade Film-Cooling Hole Geometry Optimization (CFD)', stack: 'ANSYS Fluent, Shaped Fan-Hole CAD', cost: 0, weeks: 8, tags: ['Gas Turbines', 'Heat Transfer'], novelty: 'Anti-vortex kidney-pair hole layout keeping coolant jet attached to blade surface.', metric: '31% higher adiabatic film-cooling effectiveness' },
      { title: 'Fault-Tolerant Triplex-Redundant Flight Control Voter Architecture', stack: '3x STM32F4, CAN Bus, FreeRTOS', cost: 5600, weeks: 9, tags: ['Avionics', 'Safety-Critical'], novelty: 'Mid-value select Byzantine voter isolating failed IMU/MCU channels in < 2 ms.', metric: 'Zero flight-control interruption under single-MCU fault' },
      { title: 'Acoustic Propeller Noise Reduction via Serrated Trailing Edges', stack: '3D Printed Props, Anechoic Mic Rig, FFT', cost: 2900, weeks: 8, tags: ['Aeroacoustics', 'UAV'], novelty: 'Owl-inspired trailing-edge serrations breaking up coherent vortex shedding tones.', metric: '5.8 dBA broadband & tonal noise reduction' },
      { title: 'Space Debris Optical Streak Detection & Orbit Determination Pipeline', stack: 'Python, OpenCV, Astropy, Orekit', cost: 0, weeks: 8, tags: ['Space Situational Awareness', 'Astrodynamics'], novelty: 'Hough-transform streak extractor fitting Two-Line Elements (TLE) from ground telescope frames.', metric: 'Sub-arcminute angular residual on LEO objects' },
      { title: 'Ramjet / Scramjet Isolator Shock-Train Position Controller', stack: 'MATLAB Simulink, State-Space MPC', cost: 0, weeks: 8, tags: ['Propulsion', 'Control'], novelty: 'Model Predictive Control preventing inlet unstart under back-pressure disturbances.', metric: 'Stabilizes shock-train within 15 ms' },
      { title: 'Ultrasonic Anemometer (3D Wind Vector) for Micro-UAV Gust Rejection', stack: '4x 40kHz Transducers, STM32G4', cost: 3400, weeks: 8, tags: ['Avionics', 'Sensors'], novelty: 'Solid-state time-of-flight wind vector measurement feeding feedforward gust compensation.', metric: '±0.15 m/s wind speed accuracy at 50 Hz' },
      { title: 'Autonomous Runway FOD (Foreign Object Debris) Detection Rover', stack: 'Raspberry Pi, YOLOv8, GPS RTK', cost: 9500, weeks: 9, tags: ['Aviation Safety', 'Computer Vision'], novelty: 'High-resolution tarmac scanner detecting bolts/stones down to 1.5 cm diameter.', metric: '97.4% FOD recall at 15 km/h patrol speed' },
      { title: 'Low-Reynolds-Number Ornithopter Flapping-Wing Lift Mechanism', stack: 'Carbon Rods, Mylar Wing, Coreless Motor', cost: 3100, weeks: 8, tags: ['Micro Air Vehicles', 'Aerodynamics'], novelty: 'Passive wing-pitch feathering generating leading-edge vortex lift on downstroke.', metric: '1.35 lift-to-weight ratio at 14 Hz flapping' },
    ],
  },
  {
    stream: 'CHEM',
    topics: [
      { title: 'PEM Water Electrolyzer Green Hydrogen Cell & Tafel Polarization Study', stack: 'Nafion 117 Membrane, Pt/IrO2, Arduino DAQ', cost: 8500, weeks: 10, tags: ['Green Hydrogen', 'Electrochemistry'], novelty: 'Bipolar flow-field serpentine channel optimization minimizing mass-transport overpotential.', metric: '74% voltage efficiency at 1.0 A/cm² current density' },
      { title: 'Amine-Functionalized Biochar Adsorbent for Direct Air CO2 Capture', stack: 'Coconut-Shell Biochar, TEPA, NDIR CO2 Sensor', cost: 3800, weeks: 9, tags: ['Carbon Capture', 'Sustainability'], novelty: 'Low-temperature (85°C) thermal swing regeneration using waste solar heat.', metric: '2.4 mmol CO2/g adsorption capacity over 15 cycles' },
      { title: 'ASPEN Plus Process Intensification of Dividing-Wall Distillation Column', stack: 'ASPEN Plus / DWSIM, Python', cost: 0, weeks: 8, tags: ['Process Simulation', 'Distillation'], novelty: 'Single-shell thermally coupled column separating ternary BTX aromatics.', metric: '32% reboiler energy savings vs conventional two-column train' },
      { title: '3D-Printed Microfluidic Continuous-Flow Reactor for Biodiesel Synthesis', stack: 'Resin 3D Print, Syringe Pumps, GC/Titration', cost: 4200, weeks: 9, tags: ['Microreactors', 'Biofuels'], novelty: 'Split-and-recombine micromixer achieving millisecond transesterification mass transfer.', metric: '98.2% FAME conversion in 45 seconds residence time' },
      { title: 'Graphene-Oxide Mixed-Matrix Membrane for Heavy Metal Wastewater Removal', stack: 'PES Polymer, GO Nanosheets, Dead-End Cell', cost: 4600, weeks: 9, tags: ['Membrane Tech', 'Water Treatment'], novelty: 'Hydrophilic GO nanochannels boosting pure-water flux while rejecting Pb2+ and Cr6+.', metric: '97.8% heavy-metal rejection at 4 bar transmembrane pressure' },
      { title: 'Model Predictive Control (MPC) of Exothermic CSTR Runaway Prevention', stack: 'MATLAB / Python CasADi, Jacketed CSTR', cost: 0, weeks: 8, tags: ['Process Control', 'Safety'], novelty: 'Nonlinear MPC enforcing coolant valve constraints near thermal runaway boundaries.', metric: 'Zero temperature overshoot under +20% feed disturbance' },
      { title: 'Chitosan-Starch Biodegradable Active Food Packaging Film with Essential Oils', stack: 'Chitosan, Glycerol, UTM, UV-Vis', cost: 2600, weeks: 8, tags: ['Biopolymers', 'Packaging'], novelty: 'Controlled thymol release inhibiting microbial growth while maintaining high tensile strength.', metric: 'Extends perishable shelf-life by 5 days; 100% soil degradable' },
      { title: 'Photocatalytic TiO2/g-C3N4 Reactor for Textile Dye Degradation under Sunlight', stack: 'g-C3N4 Catalyst, UV-Vis Spectrophotometer', cost: 3400, weeks: 8, tags: ['Catalysis', 'Effluent Treatment'], novelty: 'Z-scheme heterojunction extending photo-activity into visible solar spectrum.', metric: '96.5% Methylene Blue & Reactive Black degradation in 60 min' },
      { title: 'Li-Ion Battery Black-Mass Hydrometallurgical Cobalt & Lithium Recovery', stack: 'Organic Acid Leaching, pH/Temp Controller', cost: 3900, weeks: 9, tags: ['Battery Recycling', 'Circular Economy'], novelty: 'Citric-acid + H2O2 green leaching replacing corrosive mineral acids.', metric: '95.4% Li and 93.8% Co leaching recovery efficiency' },
      { title: 'Pinch Analysis & Heat Exchanger Network (HEN) Retrofit for Refinery', stack: 'Python, DWSIM, Composite Curves', cost: 0, weeks: 7, tags: ['Thermodynamics', 'Energy Integration'], novelty: 'Automated grand-composite-curve utility targeting minimizing hot/cold utility load.', metric: '28% external steam utility reduction' },
      { title: 'Sodium-Ion Battery Hard-Carbon Anode Synthesis from Agricultural Waste', stack: 'Tube Furnace / Pyrolyzer, Coin Cell Tester', cost: 6800, weeks: 10, tags: ['Energy Storage', 'Materials'], novelty: 'Two-step acid-wash + 1100°C carbonization of groundnut shells creating closed nanopores.', metric: '285 mAh/g reversible capacity with 91% retention at 100 cycles' },
      { title: 'Electrocoagulation Reactor with Solar MPPT for Dairy & Tannery Effluent', stack: 'Al/Fe Electrodes, DC Supply, Turbidity/COD', cost: 3700, weeks: 8, tags: ['Electrochemistry', 'Wastewater'], novelty: 'Polarity-reversal pulse power preventing electrode passivation.', metric: '91% COD and 98% turbidity reduction in 30 min' },
      { title: 'HAZOP & LOPA Quantitative Risk Digital Assistant for Chemical Plants', stack: 'Python, Neo4j Knowledge Graph, Streamlit', cost: 0, weeks: 7, tags: ['Process Safety', 'HAZOP'], novelty: 'P&ID deviation propagation graph calculating SIL (Safety Integrity Level) requirements.', metric: 'Cuts HAZOP worksheet generation time by 60%' },
      { title: 'Phase-Change Microcapsules for Thermal Regulating Smart Textiles', stack: 'Melamine-Formaldehyde Shell, n-Octadecane', cost: 3500, weeks: 8, tags: ['Smart Materials', 'Encapsulation'], novelty: 'In-situ polymerization encapsulating high-latent-heat paraffin onto cotton fabric.', metric: '138 J/g latent heat storage with 50-wash durability' },
      { title: 'Biogas Upgrading to Bio-CNG via Water Scrubbing & Pressure Swing', stack: 'Packed Column, CO2/CH4 Sensors, Arduino', cost: 4800, weeks: 9, tags: ['Bioenergy', 'Gas Separation'], novelty: 'Counter-current packed-bed absorption stripping H2S and CO2 to > 95% methane purity.', metric: 'Upgrades raw 58% CH4 biogas to 96.1% Bio-CNG' },
      { title: 'Non-Newtonian Rheology & Shear-Thinning Study of 3D-Printing Ceramic Slurries', stack: 'Rotational Viscometer, Alumina Suspension', cost: 3200, weeks: 8, tags: ['Rheology', 'Ceramics'], novelty: 'Herschel-Bulkley yield-stress tuning preventing nozzle clogging and slumping.', metric: '65 vol% solid loading with clean self-supporting extrusion' },
      { title: 'Perovskite-Silicon Tandem Solar Cell Optical & Carrier Transport Model', stack: 'SCAPS-1D / Python, Drift-Diffusion', cost: 0, weeks: 8, tags: ['Photovoltaics', 'Semiconductors'], novelty: 'Bandgap-matched CsPbI3/Si sub-cell thickness optimization minimizing recombination.', metric: 'Simulated 29.4% power conversion efficiency' },
      { title: 'Supercritical CO2 Extraction Optimization of Essential Oils & Nutraceuticals', stack: 'DWSIM / Response Surface Methodology', cost: 0, weeks: 7, tags: ['Separation Processes', 'Green Chem'], novelty: 'Box-Behnken pressure-temperature response surface maximizing bioactive purity without solvents.', metric: '24% higher yield vs Soxhlet hexane extraction' },
      { title: 'Corrosion Rate Monitoring & Green Plant-Extract Inhibitor Evaluation', stack: 'Electrochemical Tafel Plot, Mild Steel, HCl', cost: 2900, weeks: 8, tags: ['Corrosion', 'Materials'], novelty: 'Tannin-rich neem/pomegranate peel extract forming adsorbed protective film.', metric: '89.5% corrosion inhibition efficiency at 400 ppm' },
      { title: 'Fluidized-Bed Biomass Gasifier CFD & Syngas H2/CO Ratio Optimizer', stack: 'ANSYS Fluent Eulerian-Eulerian, Python', cost: 0, weeks: 9, tags: ['Multiphase CFD', 'Clean Energy'], novelty: 'Steam-to-biomass ratio control maximizing hydrogen-rich syngas yield.', metric: 'H2 content boosted from 18% to 34 vol%' },
      { title: 'Zeolite-Catalyzed Plastic Pyrolysis to Drop-In Aviation/Diesel Hydrocarbons', stack: 'ZSM-5 Catalyst, Batch Reactor, GC-MS', cost: 5200, weeks: 9, tags: ['Waste-to-Fuel', 'Catalysis'], novelty: 'Hierarchical mesoporous ZSM-5 cracking HDPE/PP waste into narrow C8–C16 liquid fraction.', metric: '78 wt% liquid oil yield with low wax content' },
      { title: 'Automated pH Neutralization Nonlinear Adaptive Controller', stack: 'Arduino/STM32, Peristaltic Pumps, pH Probe', cost: 3400, weeks: 8, tags: ['Process Control', 'Instrumentation'], novelty: 'Gain-scheduled titration curve compensator handling steep pH=7 gain spikes.', metric: 'Settles within ±0.15 pH units in < 25 seconds' },
      { title: 'Aerogel Silica Thermal Insulation Blanket for Cryogenic/Industrial Pipes', stack: 'TEOS Sol-Gel, Ambient Pressure Drying', cost: 4100, weeks: 9, tags: ['Nanomaterials', 'Insulation'], novelty: 'Surface silylation enabling ambient-pressure drying without supercritical autoclave.', metric: 'Thermal conductivity of 0.019 W/m·K' },
      { title: 'Reactive Distillation Simulation for Ethyl Acetate Esterification', stack: 'DWSIM / ASPEN Plus', cost: 0, weeks: 7, tags: ['Reaction Engineering', 'Simulation'], novelty: 'In-situ product removal shifting equilibrium conversion beyond batch limits.', metric: '99.1% acetic acid conversion in single column' },
      { title: 'Microbial Fuel Cell (MFC) Generating Electricity from Dairy Wastewater', stack: 'Carbon Cloth Electrodes, PEM, Data Logger', cost: 3100, weeks: 8, tags: ['Bioelectrochemistry', 'Wastewater'], novelty: 'MnO2-coated cathode catalyst boosting oxygen reduction kinetics.', metric: '420 mW/m² peak power density with 84% COD removal' },
    ],
  },
  {
    stream: 'BIOMED',
    topics: [
      { title: 'Wearable 3-Lead ECG Patch with TinyML Arrhythmia & AFib Classifier', stack: 'AD8232, ESP32-S3, TFLite Micro, MIT-BIH', cost: 2600, weeks: 9, tags: ['Cardiology', 'Wearables', 'TinyML'], novelty: 'Pan-Tompkins R-peak + 1D-CNN running locally on wrist/chest patch without cloud latency.', metric: '98.1% sensitivity on MIT-BIH arrhythmia dataset' },
      { title: 'Cuffless Continuous Blood Pressure Monitor via Dual PPG-ECG PAT', stack: 'MAX30102, AD8232, STM32, Python ML', cost: 2900, weeks: 9, tags: ['Vital Signs', 'Signal Processing'], novelty: 'Pulse Arrival Time (PAT) + second-derivative PPG morphology features calibrated per user.', metric: 'MAE 4.1 mmHg SBP / 3.2 mmHg DBP (AAMI Grade A)' },
      { title: '3D-Printed Myoelectric Bionic Hand with Adaptive Grasp Patterns', stack: 'MyoWare sEMG, STM32, 5x Micro Servos', cost: 6800, weeks: 10, tags: ['Prosthetics', 'sEMG', 'Rehab'], novelty: 'Dual-channel forearm EMG envelope + LDA classifier switching power, pinch, and tripod grips.', metric: '93.5% gesture classification in < 90 ms' },
      { title: 'Point-of-Care Smartphone Lateral-Flow & Urine Dipstick Colorimetric Analyzer', stack: '3D Printed Lightbox, ESP32-CAM, OpenCV', cost: 2200, weeks: 8, tags: ['Diagnostics', 'Point-of-Care'], novelty: 'White-balance calibrated enclosed optical chamber eliminating ambient lighting bias.', metric: 'R² = 0.992 concentration linearity across clinical range' },
      { title: 'Non-Invasive Near-Infrared (NIR) Hemoglobin & Anemia Screener', stack: 'Multi-Wavelength LEDs (660/880/940nm), STM32', cost: 3400, weeks: 9, tags: ['Optical Biosensors', 'Hematology'], novelty: 'Photoplethysmographic Beer-Lambert ratio model estimating Hb without finger prick.', metric: '±0.65 g/dL accuracy vs clinical hematology analyzer' },
      { title: 'EEG Motor-Imagery Brain-Computer Interface (BCI) for Wheelchair Control', stack: 'OpenBCI / ADS1299, Python CSP + LDA', cost: 9500, weeks: 10, tags: ['BCI', 'Neuroengineering', 'EEG'], novelty: 'Common Spatial Pattern (CSP) mu/beta band filtering decoding left/right hand imagery.', metric: '86.4% 3-class BCI accuracy with 1.2 s command latency' },
      { title: 'Smart Infusion Pump Drip-Rate & Air-Bubble Optical Safety Monitor', stack: 'ESP32, IR Optical Interrupter, Ultrasonic', cost: 2400, weeks: 8, tags: ['Medical Devices', 'Patient Safety'], novelty: 'Retrofittable clamp-on drip counter detecting occlusion, free-flow, and micro-bubbles.', metric: '±1.5% flow-rate accuracy with < 0.5 s alarm response' },
      { title: 'Automated Retinal Fundus Diabetic Retinopathy & Glaucoma Triage AI', stack: 'PyTorch, ConvNeXt, Grad-CAM, FastAPI', cost: 0, weeks: 8, tags: ['Medical Imaging', 'Ophthalmology'], novelty: 'Optic-disc cup-to-disc ratio segmentation + Grad-CAM lesion heatmaps for rural clinics.', metric: 'AUROC 0.97 on APTOS & REFUGE benchmarks' },
      { title: 'Smart Gait-Analysis Insole with Plantar Pressure Mapping for Diabetic Foot', stack: '8x FSR Sensors, nRF52 BLE, Mobile App', cost: 3200, weeks: 8, tags: ['Biomechanics', 'Wearables', 'Diabetes'], novelty: 'Real-time peak plantar pressure hotspot alerting preventing neuropathic foot ulcers.', metric: '100 Hz pressure-map streaming with < 3% drift' },
      { title: 'Portable Spirometer & COPD/Asthma Peak-Flow Digital Analyzer', stack: 'MPXV7002DP Differential Pressure, ESP32', cost: 2700, weeks: 8, tags: ['Pulmonology', 'Medical Instrumentation'], novelty: '3D-printed Venturi flow tube computing FVC, FEV1, and FEV1/FVC ratio automatically.', metric: '±2.8% flow volume accuracy vs clinical spirometer' },
      { title: '3D Bioprinting GelMA Hydrogel Scaffold Porosity & Mechanical FEA', stack: 'ANSYS, MATLAB Image Analysis, Rheology', cost: 0, weeks: 8, tags: ['Tissue Engineering', 'Biomaterials'], novelty: 'Pore-size & strut-thickness optimization balancing nutrient diffusion and compressive modulus.', metric: '82% interconnected porosity matching trabecular bone' },
      { title: 'Neonatal Jaundice Transcutaneous Bilirubinometer Prototype', stack: 'AS7341 11-Channel Spectral Sensor, ESP32', cost: 3100, weeks: 8, tags: ['Pediatrics', 'Biophotonics'], novelty: 'Multi-spectral melanin-compensated reflectance algorithm screening hyperbilirubinemia.', metric: '±1.1 mg/dL correlation with serum bilirubin' },
      { title: 'DICOM 3D CT/MRI Lung Nodule Segmentation & Volume Rendering Suite', stack: 'Python, MONAI, VTK, PyTorch 3D U-Net', cost: 0, weeks: 9, tags: ['Radiology AI', '3D Medical Imaging'], novelty: 'Anisotropic 3D U-Net segmenting pulmonary nodules and computing doubling-time volume.', metric: 'Dice score 0.89 on LUNA16 CT scans' },
      { title: 'Tremor-Canceling Active Stabilization Spoon for Parkinson’s Patients', stack: 'STM32, MPU6050, 2x Brushless Gimbals', cost: 4800, weeks: 9, tags: ['Assistive Tech', 'Control Systems'], novelty: 'Bandpass 4–12 Hz tremor estimator driving counter-phase pitch/roll gimbal motors.', metric: '76% reduction in spoon-bowl tremor amplitude' },
      { title: 'Sweat-Based Wearable Lactate & Glucose Electrochemical Biosensor Patch', stack: 'Screen-Printed Electrode, Potentiostat IC', cost: 4200, weeks: 9, tags: ['Biosensors', 'Electrochemistry'], novelty: 'Miniaturized chronoamperometry front-end tracking athletic/metabolic fatigue biomarkers.', metric: '0.1–25 mM linear lactate detection range' },
      { title: 'Fetal Phonocardiogram (fPCG) & Uterine Contraction Home Monitor', stack: 'Piezo Acoustic Sensor, STM32, Wavelet Denoising', cost: 2800, weeks: 8, tags: ['Maternal Health', 'Acoustic DSP'], novelty: 'Adaptive maternal-ECG/breathing cancellation isolating fetal S1-S2 heart sounds.', metric: '±2.4 BPM fetal heart rate accuracy' },
      { title: 'Smart Fall-Detection & Posture Rehab Belt with Airbag/Alert Trigger', stack: 'STM32, BNO085 9-Axis IMU, BLE/GSM', cost: 3100, weeks: 8, tags: ['Geriatric Care', 'Wearables'], novelty: 'Impact-velocity + post-fall orientation state machine cutting false alarms from sitting.', metric: '98.4% fall sensitivity with < 0.5% false positives' },
      { title: 'Ultrasound Elastography Speckle-Tracking Tissue Stiffness Estimator', stack: 'MATLAB, RF Ultrasound Dataset, Python', cost: 0, weeks: 8, tags: ['Ultrasound', 'Medical Physics'], novelty: '2D normalized cross-correlation strain imaging highlighting stiff lesions.', metric: '4.2 dB contrast-to-noise ratio improvement' },
      { title: 'Automated Blood-Smear Malaria & Sickle-Cell Microscopy Counter', stack: 'Raspberry Pi, Microscope Eyepiece Cam, YOLOv8', cost: 3600, weeks: 8, tags: ['Pathology AI', 'Microscopy'], novelty: 'Automated parasitemia percentage calculation across 20 fields of view in 60 seconds.', metric: '96.7% parasite detection F1-score' },
      { title: 'Closed-Loop PID Phototherapy Incubator & Apnea Monitor', stack: 'STM32, Blue LED Array, Thermistor, IR Breath', cost: 4400, weeks: 8, tags: ['Neonatal Care', 'Control'], novelty: 'Skin-servo temperature regulation + irradiance feedback maintaining therapeutic dosage.', metric: '±0.2°C thermal stability' },
      { title: 'Smart Hearing Aid DSP with Spectral Subtraction & Directionality', stack: 'STM32H7, Dual MEMS Mics, I2S Codec', cost: 4100, weeks: 9, tags: ['Audiology', 'DSP'], novelty: 'Wide Dynamic Range Compression (WDRC) + beamforming suppressing cafeteria noise.', metric: '+7.5 dB speech-in-noise SNR gain' },
      { title: 'Vein-Finder Near-Infrared Subcutaneous Vascular Visualizer', stack: '850nm IR LED Ring, NoIR Camera, Pi Zero', cost: 3300, weeks: 7, tags: ['Biophotonics', 'Clinical Tools'], novelty: 'CLAHE adaptive histogram contrast enhancement highlighting superficial veins for cannulation.', metric: 'Reveals veins down to 3.5 mm skin depth' },
      { title: 'Electrooculography (EOG) Eye-Gaze Wheelchair & Communication Interface', stack: 'AD620 Instrumentation Amp, STM32, Ag/AgCl', cost: 2500, weeks: 8, tags: ['Assistive Tech', 'Biosignals'], novelty: 'Saccade and double-blink classifier enabling hands-free typing for ALS/quadriplegic users.', metric: '94.2% directional gaze accuracy' },
      { title: 'Antimicrobial Silver-Nanoparticle Coated Titanium Dental/Orthopedic Implant', stack: 'Ti-6Al-4V Discs, Green Synthesis, Zone Inhibition', cost: 3800, weeks: 8, tags: ['Biomaterials', 'Implants'], novelty: 'Polydopamine-anchored AgNPs preventing S. aureus biofilm without cytotoxicity.', metric: '99.1% bacterial biofilm inhibition' },
      { title: 'Sleep Apnea & SpO2 Overnight Screening Ring/Finger Pulse Oximeter', stack: 'MAX30102, nRF52, Flash Logger, Python', cost: 2400, weeks: 8, tags: ['Sleep Medicine', 'Wearables'], novelty: 'Oxygen Desaturation Index (ODI) + pulse-rate variability hypopnea event detector.', metric: '93.8% AHI severity agreement vs polysomnography' },
    ],
  },
  {
    stream: 'CIVIL',
    topics: [
      { title: 'Low-Carbon Fly-Ash & GGBS Geopolymer Concrete Mix Optimizer', stack: 'UTM Compression Rig, Python ML, IS 456', cost: 3600, weeks: 9, tags: ['Sustainable Concrete', 'Materials'], novelty: 'Alkaline-activator molarity optimization achieving M40 strength at ambient curing.', metric: '68% lower embodied CO2 than OPC M40 concrete' },
      { title: 'Wireless MEMS Accelerometer Structural Health Monitoring (SHM) Node', stack: 'ESP32-S3, ADXL355 Low-Noise IMU, LoRa', cost: 4800, weeks: 9, tags: ['SHM', 'Smart Infrastructure'], novelty: 'Operational Modal Analysis (OMA) tracking natural frequency shifts in bridges/buildings.', metric: 'Detects 0.05 Hz stiffness degradation remotely' },
      { title: 'GIS & HEC-RAS Urban Flash-Flood Inundation & Drainage Digital Twin', stack: 'QGIS, HEC-RAS 2D, Sentinel-2 DEM, Python', cost: 0, weeks: 8, tags: ['Hydrology', 'GIS', 'Flood Modeling'], novelty: '100-year monsoon rainfall runoff routing identifying permeable pavement intervention zones.', metric: '34% peak flood-depth reduction in simulated catchment' },
      { title: 'Automated BIM (IFC) Clash Detection & Embodied Carbon Estimator', stack: 'Python, IfcOpenShell, Three.js, Streamlit', cost: 0, weeks: 8, tags: ['BIM', 'Construction Tech'], novelty: 'Direct IFC-4 geometry parser flagging MEP-structural clashes and computing cradle-to-gate CO2.', metric: 'Processes 50k-element BIM models in < 9 seconds' },
      { title: 'Computer-Vision Pavement Pothole & Crack Severity Road Auditor', stack: 'Raspberry Pi, Camera, YOLOv8-Seg, GPS', cost: 4200, weeks: 8, tags: ['Transportation', 'Road Maintenance'], novelty: 'Dashboard-mounted monocular width/area estimator generating geo-tagged IRC repair logs.', metric: '95.3% crack/pothole detection at 40 km/h' },
      { title: 'Base-Isolated Multi-Story RC Frame Shake-Table Seismic Response Study', stack: 'ETABS / OpenSees, Arduino Accelerometers', cost: 5200, weeks: 9, tags: ['Earthquake Engineering', 'Structures'], novelty: 'Lead-rubber bearing vs friction-pendulum isolator comparison under IS 1893 Zone IV/V spectra.', metric: '62% reduction in inter-story drift ratio' },
      { title: 'Self-Healing Bacterial (Bacillus subtilis) Concrete Crack-Closure Study', stack: 'Calcium Lactate Capsules, Sorptivity/UTM', cost: 3800, weeks: 9, tags: ['Smart Materials', 'Concrete'], novelty: 'Expanded-perlite immobilized spores precipitating calcite to seal 0.5 mm cracks.', metric: '88% water-permeability recovery after 28 days' },
      { title: 'Smart LoRaWAN Soil-Moisture & Pore-Water Pressure Landslide Early Warning', stack: 'STM32, Capacitive Moisture, Piezometer, LoRa', cost: 4600, weeks: 9, tags: ['Geotechnical', 'Disaster Tech'], novelty: 'Antecedent rainfall + matric suction slope-stability factor-of-safety predictor.', metric: 'Issues alerts 4+ hours before critical slip threshold' },
      { title: 'Recycled Construction & Demolition (C&D) Aggregate Pervious Concrete', stack: 'C&D Waste, Permeability Apparatus, UTM', cost: 3200, weeks: 8, tags: ['Circular Construction', 'Hydraulics'], novelty: 'Silica-fume interfacial transition zone strengthening for urban parking & cycle tracks.', metric: '14 mm/s infiltration rate with 24 MPa strength' },
      { title: 'Automated Construction Site PPE & Crane-Zone Safety Vision Monitor', stack: 'Python, YOLOv8, RTSP Camera Stream', cost: 0, weeks: 7, tags: ['Construction Safety', 'AI'], novelty: 'Real-time helmet/harness compliance + exclusion-zone proximity alerting.', metric: '97.1% PPE detection accuracy at 25 FPS' },
      { title: 'EPANET Smart Water Distribution Leak Localization & Pressure Zoning', stack: 'EPANET 2.2, Python WNTR, Pressure Sensors', cost: 0, weeks: 8, tags: ['Water Resources', 'Smart City'], novelty: 'Hydraulic sensitivity matrix isolating pipe bursts from night-flow pressure drops.', metric: 'Localizes leaks within 80 m pipe segment' },
      { title: '3D Concrete Printing (3DCP) Extrudability & Buildability Rheology Model', stack: 'Vane Shear / Slump Flow, Python', cost: 3400, weeks: 8, tags: ['3D Construction', 'Materials'], novelty: 'Thixotropic open-time window optimization preventing bottom-layer buckling during printing.', metric: 'Prints 25-layer wall without elastic buckling' },
      { title: 'Urban Heat Island Mitigation via Cool-Roof & Permeable Asphalt Simulation', stack: 'ENVI-met / QGIS, IR Thermometer', cost: 0, weeks: 8, tags: ['Urban Planning', 'Climate Resilience'], novelty: 'High-albedo titanium-dioxide coating + street-canyon tree canopy microclimate modeling.', metric: '3.8°C peak ambient air temperature reduction' },
      { title: 'Fiber-Reinforced Polymer (FRP) Retrofitting of Corrosion-Damaged RC Beams', stack: 'CFRP Strips, Epoxy, 4-Point Bending Rig', cost: 5800, weeks: 9, tags: ['Structural Rehab', 'FRP'], novelty: 'U-wrap end-anchorage preventing premature debonding failure.', metric: '54% flexural load capacity restoration' },
      { title: 'Automated Critical-Path (CPM) & Monte Carlo Construction Schedule Risk Tool', stack: 'Python, NetworkX, Streamlit', cost: 0, weeks: 7, tags: ['Construction Management', 'Analytics'], novelty: '10,000-run PERT/Monte Carlo simulation quantifying weather and supply-chain delay buffers.', metric: 'P85 completion forecast within ±3 days' },
      { title: 'Constructed Wetland & Bio-Sand Filter for Greywater Reuse in Campuses', stack: 'Gravel/Sand Media, Canna Indica, BOD/TSS', cost: 3500, weeks: 8, tags: ['Environmental Eng', 'Water Reuse'], novelty: 'Vertical-flow aerated reed bed meeting CPCB toilet-flushing & landscaping standards.', metric: '92% BOD and 95% TSS removal in 24 h retention' },
      { title: 'InSAR Satellite Ground Subsidence Monitoring for Metro Tunnel Corridors', stack: 'Python, MintPy, Sentinel-1 SLC', cost: 0, weeks: 9, tags: ['Geomatics', 'Tunneling', 'InSAR'], novelty: 'Persistent Scatterer Interferometry detecting millimeter-level surface settlement.', metric: '±2.1 mm vertical deformation precision' },
      { title: 'Solar-Reflective Phase-Change Mortar for Energy-Efficient Building Envelopes', stack: 'Cement Mortar, Micro-PCM, Thermal Box', cost: 3300, weeks: 8, tags: ['Green Buildings', 'Thermal'], novelty: '28°C transition-point PCM reducing afternoon indoor cooling loads in tropical climates.', metric: '22% reduction in peak indoor heat gain' },
      { title: 'Ultra-High-Performance Fiber-Reinforced Concrete (UHPFRC) Bridge Deck Overlay', stack: 'Steel Micro-Fibers, Silica Fume, UTM', cost: 4900, weeks: 9, tags: ['Bridge Engineering', 'UHPFRC'], novelty: 'Low water-to-binder (0.18) dense matrix achieving > 120 MPa compressive strength.', metric: '126 MPa strength with 10x lower chloride diffusivity' },
      { title: 'Smart Automated Rainwater Harvesting & Aquifer Recharge Well Controller', stack: 'ESP32, Ultrasonic Level, Turbidity, Valve', cost: 2800, weeks: 7, tags: ['Hydrology', 'Smart Water'], novelty: 'First-flush turbidity diverter + groundwater table telemetry maximizing clean recharge.', metric: 'Captures 91% clean monsoon roof runoff' },
      { title: 'Slope Stability & Geogrid Reinforced Retaining Wall Limit-Equilibrium Design', stack: 'Python Bishop/Morgenstern-Price, Plaxis/FEM', cost: 0, weeks: 8, tags: ['Geotechnical', 'Slopes'], novelty: 'Genetic-algorithm search optimizing geogrid layer spacing and tensile strength.', metric: '19% reinforcement cost savings at FoS = 1.5' },
      { title: 'Non-Destructive Rebound Hammer + Ultrasonic Pulse Velocity (UPV) AI Grader', stack: 'ESP32 Logger, UPV/Schmidt Data, Random Forest', cost: 2600, weeks: 7, tags: ['NDT', 'Quality Assurance'], novelty: 'SonReb combined correlation predicting in-situ core compressive strength accurately.', metric: 'R² = 0.94 strength prediction without core cutting' },
      { title: 'Adaptive Pedestrian Crowd-Flow & Evacuation Micro-Simulation for Stations', stack: 'Python Social-Force Model, Pygame/WebGL', cost: 0, weeks: 8, tags: ['Transportation', 'Safety'], novelty: ' Bottleneck pillar placement optimization reducing emergency platform evacuation time.', metric: '27% faster emergency egress in 2,000-agent sim' },
      { title: 'Bio-Enzyme Stabilized Laterite/Black-Cotton Soil Subgrade for Rural Roads', stack: 'Terrazyme, CBR & Unconfined Compression Rig', cost: 2900, weeks: 8, tags: ['Pavement Geotech', 'Rural Infra'], novelty: 'Reducing expansive clay swelling index while doubling soaked CBR value.', metric: 'Soaked CBR increased from 3.2% to 11.4%' },
      { title: 'Digital Twin Solar Rooftop Potential & Shading Analyzer from LiDAR/DSM', stack: 'Python, Rasterio, PVLib, QGIS', cost: 0, weeks: 7, tags: ['GIS', 'Solar Urban'], novelty: 'Hourly ray-traced parapet/tree shadow modeling sizing kWp capacity per building.', metric: '±4% annual kWh yield accuracy' },
    ],
  },
];

function buildProject(stream: StreamCode, index: number, t: SeedSpec['topics'][number]): ProjectBlueprint {
  const num = String(index + 1).padStart(2, '0');
  const slug = `${stream.toLowerCase().replace('_', '-')}-${num}-${t.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 52)}`;
  const meta = STREAM_META[stream];
  const primaryTool = t.stack.split(',')[0]?.trim() || t.stack;
  const difficulty: ProjectBlueprint['difficulty'] =
    index < 8 ? 'foundational' : index < 17 ? 'intermediate' : 'capstone';

  return {
    id: `${stream}-${num}`,
    slug,
    title: t.title,
    subtitle: `${meta.short} ${difficulty === 'capstone' ? 'Capstone' : 'Research'} Blueprint using ${t.stack}`,
    stream,
    branches: [meta.short, ...t.tags.slice(0, 2)],
    tags: t.tags,
    difficulty,
    costInr: t.cost,
    weeks: t.weeks,
    problemStatement: `Conventional implementations in ${t.tags[0]} suffer from scalability, accuracy, or efficiency bottlenecks under real-world operating constraints. This project engineers "${t.title}" using ${t.stack} with the core technical contribution: ${t.novelty}`,
    bom: [
      {
        category: 'Primary Hardware / Compute Stack',
        item: t.stack,
        spec: 'Core experimental & simulation environment',
        costInr: t.cost,
      },
      {
        category: 'Data Acquisition & Benchmarking',
        item: 'Python 3.11 + NumPy + Pandas + Matplotlib',
        spec: '300-DPI IEEE vector plots & statistical ablation',
        costInr: 0,
      },
      {
        category: 'Manuscript & Presentation',
        item: 'BuildToCite IEEEtran Studio (.DOCX / .PPTX / .TEX)',
        spec: 'Double-column IEEE conference & A4 report generator',
        costInr: 0,
      },
    ],
    phases: [
      {
        step: 1,
        phase: 'Phase 01 · Literature & Baseline',
        title: 'Survey IEEE Benchmarks & Formulate Baseline Model',
        details: `Review 6–8 recent IEEE/Scopus papers on ${t.tags.join(', ')} and reproduce a conventional baseline using ${primaryTool}.`,
        aiPrompts: [
          {
            platform: 'Perplexity / Consensus / Google Scholar',
            purpose: 'Retrieve 6 real IEEE/Scopus baseline papers & quantitative benchmarks',
            prompt: `Find 6 peer-reviewed IEEE or Scopus papers (2022–2026) related to "${t.title}" (${t.tags.join(', ')}). List exact titles, authors, venues, years, experimental setups, and quantitative baseline limitations that my novelty ("${t.novelty}") improves upon. Do not fabricate citations.`,
          },
          {
            platform: 'Claude / ChatGPT / Gemini',
            purpose: 'Derive governing equations & baseline starter implementation',
            prompt: `Act as a senior ${meta.label} advisor. For "${t.title}" built with ${t.stack}, write: (1) the core mathematical formulation and system block diagram, and (2) clean starter code using ${primaryTool} to benchmark a standard baseline prior to adding my novelty ("${t.novelty}").`,
          },
        ],
      },
      {
        step: 2,
        phase: 'Phase 02 · Core Architecture',
        title: 'Build Prototype & Deterministic Telemetry Pipeline',
        details: `Implement the full ${t.stack} architecture with timestamped CSV/JSON logging and calibration checks.`,
        aiPrompts: [
          {
            platform: 'Cursor / Claude / GitHub Copilot',
            purpose: 'Generate full system architecture, module interfaces & data logger',
            prompt: `Design the complete implementation architecture for "${t.title}" using ${t.stack}. Provide: (1) module-by-module interface/pinout mapping, (2) deterministic telemetry logging code outputting timestamped CSV metrics, and (3) a pre-experiment calibration checklist.`,
          },
        ],
      },
      {
        step: 3,
        phase: 'Phase 03 · Optimization & Ablation',
        title: 'Validate Novelty & Run 3-Condition Ablation Study',
        details: `${t.novelty} Evaluate against the Phase 01 baseline to verify target metric: ${t.metric}.`,
        aiPrompts: [
          {
            platform: 'Claude / ChatGPT / Python Copilot',
            purpose: 'Design 3-regime ablation experiment & 300-DPI IEEE comparison plots',
            prompt: `My project "${t.title}" introduces: "${t.novelty}" targeting "${t.metric}". Create a 3-condition ablation test matrix (Baseline vs. Partial vs. Full Proposed System) on ${t.stack} and provide a Python Matplotlib script generating publication-ready 300-DPI comparative figures.`,
          },
        ],
      },
      {
        step: 4,
        phase: 'Phase 04 · IEEE Manuscript',
        title: 'Synthesize IEEE Conference Paper, Report & Presentation',
        details: `Draft the IEEEtran Abstract, Section I–V, and rehearse panel viva defense questions.`,
        aiPrompts: [
          {
            platform: 'Claude / ChatGPT / Gemini',
            purpose: 'Draft IEEEtran Abstract & rehearse external viva defense Q&A',
            prompt: `Draft a 180-word IEEEtran conference Abstract and 4 bulleted Section I contributions for "${t.title}" (Stack: ${t.stack}; Novelty: ${t.novelty}; Target Result: ${t.metric}), followed by 5 rigorous external examiner viva questions with concise model answers.`,
          },
        ],
      },
    ],
    noveltyAngle: t.novelty,
    targetVenues: [
      `IEEE ${meta.short} Flagship International Conference (INDICON / TENCON / ICCCNT)`,
      'IEEE Access / IEEE Transactions Domain Track',
    ],
    metrics: [t.metric, 'Baseline vs. Proposed ablation improvement across 3 operating regimes'],
    viva: [
      {
        q: `What is the core engineering novelty of "${t.title}" compared to existing baselines?`,
        a: t.novelty,
      },
      {
        q: 'What primary quantitative metric validates your proposed system?',
        a: `${t.metric}, verified across repeated trials against the conventional baseline.`,
      },
    ],
  };
}

export const ALL_PROJECTS: ProjectBlueprint[] = STREAM_SEEDS.flatMap((seed) =>
  seed.topics.map((topic, idx) => buildProject(seed.stream, idx, topic))
);



