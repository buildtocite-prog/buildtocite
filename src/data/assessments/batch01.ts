import { AssessmentQuestion, RoleLearningProgram } from './types';

function deterministicShuffleOptions(
  seedKey: string,
  opts: [string, string, string, string],
  correctIdx: 0 | 1 | 2 | 3
): { options: [string, string, string, string]; correctIndex: 0 | 1 | 2 | 3 } {
  let hash = 2166136261;
  for (let i = 0; i < seedKey.length; i++) {
    hash ^= seedKey.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const indices = [0, 1, 2, 3];
  for (let i = 3; i > 0; i--) {
    hash = Math.imul(hash ^ (hash >>> 15), 2246822519);
    const j = (hash >>> 0) % (i + 1);
    const tmp = indices[i];
    indices[i] = indices[j];
    indices[j] = tmp;
  }
  const shuffled = indices.map((idx) => opts[idx]) as [string, string, string, string];
  const newCorrect = indices.indexOf(correctIdx) as 0 | 1 | 2 | 3;
  return { options: shuffled, correctIndex: newCorrect };
}

function makeQuestions(
  prefix: string,
  specs: Array<{
    type: AssessmentQuestion['type'];
    diff: AssessmentQuestion['difficulty'];
    topic: string;
    q: string;
    opts: [string, string, string, string];
    ans: 0 | 1 | 2 | 3;
    exp: string;
  }>
): AssessmentQuestion[] {
  return specs.map((s, i) => {
    const id = `${prefix}-q${String(i + 1).padStart(2, '0')}`;
    const { options, correctIndex } = deterministicShuffleOptions(id, s.opts, s.ans);
    return {
      id,
      type: s.type,
      difficulty: s.diff,
      topic: s.topic,
      marks: 1,
      question: s.q,
      options,
      correctIndex,
      explanation: s.exp,
    };
  });
}

export const AI_ML_ENGINEER_PROGRAM: RoleLearningProgram = {
  roleId: 'ai-ml-engineer',
  roleTitle: 'AI / Machine Learning Engineer',
  stages: [
    {
      stageNumber: 1,
      stageCode: 'Stage 01 · Core Foundations',
      title: 'Core Foundations',
      duration: 'Weeks 1–3',
      subtitle: 'Learn the fundamentals',
      overview:
        'Build a rigorous mathematical and programming foundation in linear algebra, multivariable calculus, probability, Python vectorization, PyTorch autograd, and classical ML algorithms.',
      activities: [
        'Master NumPy broadcasting, matrix decompositions (SVD/eigenvalues), and tensor shapes.',
        'Implement backpropagation, loss functions, and optimizers from scratch before using PyTorch modules.',
        'Train baseline tabular and neural classifiers with proper train/validation/test leakage prevention.',
        'Build a clean PyTorch Dataset, DataLoader, and modular training loop with reproducible seeds.',
        'Benchmark baseline accuracy, F1-score, and inference latency on a reference dataset.',
      ],
      deliverable: 'A verified PyTorch baseline training & evaluation pipeline with zero data leakage.',
      aiTutorRole: 'AI Foundation Tutor',
      aiTutorPrompt: `Act as an expert engineering professor and personal AI tutor specializing in AI / Machine Learning Engineer.
My goal is to become a skilled AI / Machine Learning Engineer from beginner to intermediate level.
Teach me according to the following learning structure:
1. Explain each fundamental concept in simple language (Linear Algebra, Calculus/Backprop, Probability, Python/NumPy, PyTorch Tensors & Autograd, Classical ML baselines).
2. Start with prerequisites and gradually move to advanced concepts.
3. Provide real-world engineering examples.
4. Recommend free learning resources and documentation.
5. Give practical exercises after every topic.
6. Explain difficult concepts using diagrams, examples, and step-by-step explanations.
7. Ask me questions to check my understanding.
8. Evaluate my answers and explain mistakes.
9. Give me a mini-project related to this topic.
10. Track my learning progress.
For every topic, provide:
- Topic name
- Learning objectives
- Detailed explanation
- Tools required
- Practical exercises
- Expected learning outcome
- Assessment questions
Do not skip prerequisites. Teach one topic at a time and wait for my response before proceeding.
My target is to complete Stage 01: Core Foundations successfully.`,
      passScore: 20,
      questions: makeQuestions('aiml-s1', [
        // 10 MCQs
        { type: 'mcq', diff: 'foundational', topic: 'PyTorch Autograd', q: 'What happens if you call loss.backward() twice on the same computation graph in PyTorch without setting retain_graph=True?', opts: ['PyTorch raises a RuntimeError because intermediate buffers were freed', 'Gradients are automatically averaged across both passes', 'The optimizer steps twice automatically', 'The model weights reset to zero'], ans: 0, exp: 'By default PyTorch frees intermediate activations after backward() to save memory, raising a RuntimeError on a second backward() call unless retain_graph=True is passed.' },
        { type: 'mcq', diff: 'foundational', topic: 'Gradient Accumulation', q: 'Why must optimizer.zero_grad() be called before each new training step in PyTorch?', opts: ['PyTorch accumulates gradients into .grad tensors by default', 'It resets the learning rate scheduler', 'It clears GPU VRAM cache', 'It detaches batch normalization running stats'], ans: 0, exp: 'PyTorch adds new gradients to existing .grad buffers so gradient accumulation works naturally; failing to zero them mixes gradients from previous mini-batches.' },
        { type: 'mcq', diff: 'foundational', topic: 'Loss Functions', q: 'Which loss function expects raw unnormalized logits rather than softmax probabilities in PyTorch?', opts: ['nn.CrossEntropyLoss', 'nn.NLLLoss', 'nn.BCELoss', 'nn.KLDivLoss'], ans: 0, exp: 'nn.CrossEntropyLoss combines nn.LogSoftmax and nn.NLLLoss in one numerically stable operation, so passing softmax outputs compresses gradients.' },
        { type: 'mcq', diff: 'foundational', topic: 'Linear Algebra', q: 'In Singular Value Decomposition A = U Σ V^T, what do the non-zero diagonal entries of Σ represent?', opts: ['Singular values (square roots of eigenvalues of A^T A)', 'Determinants of submatrices', 'Condition numbers of each row', 'Orthogonal basis vectors'], ans: 0, exp: 'The diagonal matrix Σ contains non-negative singular values ordered from largest to smallest, equal to the square roots of the eigenvalues of A^T A.' },
        { type: 'mcq', diff: 'foundational', topic: 'Optimization', q: 'How does AdamW differ from standard Adam?', opts: ['It decouples weight decay from the adaptive gradient update', 'It removes the second-moment moving average', 'It uses L1 regularization instead of L2', 'It requires no learning rate hyperparameter'], ans: 0, exp: 'Standard Adam scales L2 regularization by the adaptive learning rate; AdamW applies weight decay directly to weights, improving generalization in neural networks and transformers.' },
        { type: 'mcq', diff: 'foundational', topic: 'Regularization', q: 'What is the purpose of inverted dropout during neural network training?', opts: ['Scales active activations by 1/(1-p) at train time so inference needs no scaling', 'Drops neurons only during evaluation', 'Normalizes activations to zero mean and unit variance', 'Increases batch size dynamically'], ans: 0, exp: 'Inverted dropout scales surviving activations by 1/(1-p) during training so the expected activation magnitude matches test-time inference without extra multiplication.' },
        { type: 'mcq', diff: 'foundational', topic: 'Evaluation Metrics', q: 'For a binary classifier with 99% negative class imbalance where catching positives is critical, which metric is most informative?', opts: ['Precision-Recall AUC (PR-AUC) and F1-score', 'Raw classification accuracy', 'Mean Squared Error', 'R-squared'], ans: 0, exp: 'Raw accuracy would be 99% for a trivial all-negative classifier; PR-AUC and F1 directly measure performance on the minority positive class.' },
        { type: 'mcq', diff: 'foundational', topic: 'Normalization', q: 'Why is Layer Normalization preferred over Batch Normalization in Transformer architectures?', opts: ['It normalizes across features per token independently of batch size and sequence length', 'It requires fewer learnable parameters than bias addition', 'It eliminates the need for residual connections', 'It computes statistics only once at initialization'], ans: 0, exp: 'Sequence lengths vary and LLM batch sizes per GPU are often small; LayerNorm computes mean/variance across the hidden dimension for each token independently.' },
        { type: 'mcq', diff: 'foundational', topic: 'Activation Functions', q: 'What causes the "dying ReLU" problem?', opts: ['Large negative pre-activations push neurons into the zero-gradient region permanently', 'Exponential overflow in float16', 'Exploding gradients when inputs exceed 1', 'Symmetric saturation around zero'], ans: 0, exp: 'For x < 0, ReLU outputs 0 with gradient 0; if a large update pushes weights so x < 0 for all inputs, that neuron never receives non-zero gradients again.' },
        { type: 'mcq', diff: 'foundational', topic: 'Data Splitting', q: 'When should feature scaling (e.g., StandardScaler) be fitted in a machine learning pipeline?', opts: ['Strictly on the training split only, then applied to validation and test splits', 'On the entire dataset before splitting', 'Separately on train, validation, and test splits', 'Only on the test split'], ans: 0, exp: 'Fitting scalers on validation/test data leaks test-set mean and variance into training, inflating validation metrics.' },
        // 5 Technical Knowledge
        { type: 'technical', diff: 'intermediate', topic: 'Backpropagation Math', q: 'For a linear layer y = Wx + b with upstream gradient dL/dy, what is the exact gradient dL/dW?', opts: ['(dL/dy) x^T', 'x^T (dL/dy)', 'W^T (dL/dy)', '(dL/dy) W'], ans: 0, exp: 'By matrix calculus chain rule, for y = Wx, dL/dW = (dL/dy) x^T so dimensions match W (out_features × in_features).' },
        { type: 'technical', diff: 'intermediate', topic: 'Initialization', q: 'Why does Kaiming (He) initialization scale weights by sqrt(2 / n_in)?', opts: ['To preserve activation variance across deep ReLU layers that zero half the distribution', 'To bound weights strictly within [-1, 1]', 'To enforce orthogonality across attention heads', 'To match L1 sparsity targets'], ans: 0, exp: 'ReLU sets negative inputs to zero, halving output variance; multiplying variance by 2/n_in keeps forward signal variance constant across depth.' },
        { type: 'technical', diff: 'intermediate', topic: 'Bias-Variance Tradeoff', q: 'A model achieves 99.4% training accuracy and 71.2% validation accuracy. Which intervention directly targets this regime?', opts: ['Increase weight decay, dropout, or training data augmentation', 'Increase hidden layer width by 4x', 'Train for 50 more epochs without regularization', 'Remove validation early stopping'], ans: 0, exp: 'A large train-validation gap indicates high variance (overfitting), mitigated by regularization, dropout, data augmentation, or reducing capacity.' },
        { type: 'technical', diff: 'intermediate', topic: 'Tensor Broadcasting', q: 'In NumPy/PyTorch, what is the resulting shape when adding a tensor of shape (32, 1, 128) and a tensor of shape (16, 128)?', opts: ['(32, 16, 128)', 'Broadcasting ValueError/RuntimeError', '(32, 1, 128)', '(16, 128)'], ans: 0, exp: 'Right-aligning dimensions: (32, 1, 128) and (1, 16, 128) broadcast size-1 dimensions to produce (32, 16, 128).' },
        { type: 'technical', diff: 'intermediate', topic: 'Probability & Calibration', q: 'What does a Brier Score measure for probabilistic classifiers?', opts: ['Mean squared difference between predicted probabilities and true binary outcomes', 'Ratio of true positives to false positives', 'Rank ordering independent of threshold', 'Log-determinant of the covariance matrix'], ans: 0, exp: 'Brier Score = (1/N) Σ (p_i - y_i)^2 measures both discrimination and probability calibration (lower is better).' },
        // 5 Scenario-Based
        { type: 'scenario', diff: 'intermediate', topic: 'Validation Mode Bug', q: 'Your PyTorch classifier gets 94% validation accuracy during training, but drops to 52% when loaded in a separate inference script. What is the most likely cause?', opts: ['Forgot model.eval() and torch.no_grad(), leaving Dropout and BatchNorm in training mode', 'Saved weights using state_dict() instead of full pickle', 'Used float32 instead of float64 at inference', 'Loaded weights onto CPU instead of GPU'], ans: 0, exp: 'Without model.eval(), Dropout randomly drops neurons during inference and BatchNorm uses single-sample batch statistics instead of running averages.' },
        { type: 'scenario', diff: 'intermediate', topic: 'Data Leakage Diagnosis', q: 'A medical imaging model achieves 0.99 AUROC on random patient-slice splits but drops to 0.74 AUROC on new hospital patients. What went wrong?', opts: ['Slices from the same patient appeared in both train and validation splits', 'Learning rate was too small', 'CrossEntropyLoss was used instead of MSE', 'Batch size was not a power of 2'], ans: 0, exp: 'Splitting slices randomly instead of using GroupKFold by patient ID lets the model memorize patient-specific anatomy across splits.' },
        { type: 'scenario', diff: 'intermediate', topic: 'Exploding Gradients', q: 'During RNN/Transformer training, the loss suddenly becomes NaN at step 420. What immediate stabilization pair should you apply?', opts: ['Gradient norm clipping (clip_grad_norm_) and linear learning-rate warmup', 'Increase learning rate by 10x', 'Remove LayerNorm layers', 'Switch from AdamW to vanilla SGD without momentum'], ans: 0, exp: 'Early random weights can produce large gradient spikes; LR warmup + gradient norm clipping (e.g., max_norm=1.0) prevents NaN divergence.' },
        { type: 'scenario', diff: 'intermediate', topic: 'Class Imbalance', q: 'In defect detection with 1% positive defects, standard BCE loss predicts all-negative. How should you modify the loss without distorting probabilities severely?', opts: ['Use BCEWithLogitsLoss with pos_weight or Focal Loss with gamma=2', 'Switch to Mean Absolute Error', 'Remove all negative samples from validation', 'Increase dropout to 0.9'], ans: 0, exp: 'Focal Loss down-weights easy negative examples so gradient updates focus on hard minority positives.' },
        { type: 'scenario', diff: 'intermediate', topic: 'Mixed Precision Training', q: 'When training with float16 automatic mixed precision (AMP), why is GradScaler necessary?', opts: ['To prevent small gradients from underflowing to zero in float16 dynamic range', 'To quantize weights to INT4 during forward pass', 'To double GPU memory bandwidth', 'To convert outputs to float64'], ans: 0, exp: 'FP16 has limited exponent range (min ~6e-8); GradScaler multiplies loss before backward() and unscales gradients before optimizer.step().' },
        // 5 Practical Problem-Solving
        { type: 'practical', diff: 'intermediate', topic: 'Tensor Shape Debugging', q: 'A Conv2d(in_channels=3, out_channels=16, kernel_size=3, padding=1) receives input (8, 3, 64, 64). What is the output tensor shape?', opts: ['(8, 16, 64, 64)', '(8, 16, 62, 62)', '(8, 3, 64, 64)', '(16, 8, 64, 64)'], ans: 0, exp: 'With kernel_size=3, stride=1, and padding=1, spatial dimensions are preserved: (64 - 3 + 2)/1 + 1 = 64, yielding (8, 16, 64, 64).' },
        { type: 'practical', diff: 'intermediate', topic: 'Parameter Counting', q: 'How many trainable parameters does nn.Linear(128, 64, bias=True) have?', opts: ['8,256', '8,192', '192', '4,096'], ans: 0, exp: 'Weights = 128 × 64 = 8,192 plus 64 bias terms = 8,256 trainable parameters.' },
        { type: 'practical', diff: 'intermediate', topic: 'Gradient Accumulation Math', q: 'You want an effective batch size of 64, but GPU VRAM only fits batch size 16. How do you configure gradient accumulation properly?', opts: ['Accumulate 4 micro-batches, divide loss by 4 before backward(), then step() and zero_grad()', 'Accumulate 4 micro-batches and multiply loss by 4 before backward()', 'Step optimizer every micro-batch and zero_grad() every 4 steps', 'Set learning rate to 0 for 3 steps'], ans: 0, exp: 'Dividing each micro-batch loss by accumulation_steps=4 ensures the summed gradient equals the exact mean gradient of a 64-sample batch.' },
        { type: 'practical', diff: 'intermediate', topic: 'Reproducibility', q: 'Which combination ensures deterministic data loader shuffling and PyTorch ops across runs?', opts: ['Seed Python, NumPy, torch.manual_seed, torch.cuda.manual_seed_all, and DataLoader worker_init_fn', 'Only setting random.seed(42)', 'Setting shuffle=True with num_workers=8 without seeds', 'Calling torch.no_grad() during training'], ans: 0, exp: 'Multi-worker DataLoaders and CUDA kernels maintain separate RNG states that must all be seeded for deterministic reproduction.' },
        { type: 'practical', diff: 'intermediate', topic: 'Memory Leak Prevention', q: 'Logging total_loss += loss inside a training loop causes GPU memory to grow every batch until OOM. What is the fix?', opts: ['Use total_loss += loss.item() or loss.detach() to avoid retaining the autograd graph', 'Call gc.collect() every forward pass', 'Move model to CPU after every batch', 'Disable optimizer momentum'], ans: 0, exp: 'Accumulating tensor `loss` keeps references to the entire computation graph across batches; `.item()` extracts a plain Python float.' },
      ]),
    },
    {
      stageNumber: 2,
      stageCode: 'Stage 02 · Production Engineering & Standards',
      title: 'Production Engineering & Standards',
      duration: 'Weeks 4–7',
      subtitle: 'Develop professional skills',
      overview:
        'Transition from notebook prototypes to production ML systems: LoRA/QLoRA fine-tuning, hybrid GraphRAG retrieval, ONNX/TensorRT quantization, vLLM serving, and FastAPI microservices.',
      activities: [
        'Fine-tune an open-weights LLM or vision backbone using parameter-efficient LoRA adapters.',
        'Build a hybrid dense + sparse retrieval pipeline with cross-encoder reranking and citation grounding.',
        'Export models to ONNX Runtime / AWQ 4-bit quantization and benchmark p50/p95 latency and throughput.',
        'Wrap inference in a typed FastAPI service with request batching, timeouts, and structured Pydantic validation.',
        'Configure automated data-drift and latency monitoring with Prometheus and Evidently.',
      ],
      deliverable: 'A containerized, quantized ML/LLM inference API with benchmarked p95 latency and drift telemetry.',
      aiTutorRole: 'AI Professional Engineering Tutor',
      aiTutorPrompt: `Act as a senior industry professional and engineering mentor specializing in AI / Machine Learning Engineer.
I have completed the Core Foundations stage. Now train me to work on industry-level engineering problems.
Follow this structure:
1. Teach advanced technical concepts (Transformers, LoRA/QLoRA, Hybrid RAG & Reranking, ONNX/TensorRT/AWQ Quantization, vLLM Continuous Batching, FastAPI Serving, MLOps Drift Monitoring).
2. Explain professional tools and technologies.
3. Demonstrate real-world industry workflows.
4. Teach applicable industry standards and best practices.
5. Give realistic engineering problem statements.
6. Guide me through practical implementation.
7. Teach debugging, testing, optimization, and troubleshooting.
8. Provide intermediate and advanced assignments.
9. Review my work and identify technical weaknesses.
10. Prepare me for professional technical interviews.
For every assignment, provide:
- Problem statement
- Requirements
- Tools and technologies
- Implementation guidance
- Testing criteria
- Expected results
- Evaluation rubric
Do not simply provide completed solutions. Encourage me to implement, explain, and defend my decisions.
My target is to complete Stage 02: Production Engineering & Standards.`,
      passScore: 20,
      questions: makeQuestions('aiml-s2', [
        // 10 MCQs
        { type: 'mcq', diff: 'intermediate', topic: 'PEFT / LoRA', q: 'How does Low-Rank Adaptation (LoRA) reduce fine-tuning VRAM requirements?', opts: ['Freezes pretrained weights W0 and trains low-rank matrices A and B where ΔW = BA (r << d)', 'Prunes 90% of attention heads permanently', 'Trains only the embedding lookup table', 'Replaces self-attention with depthwise convolutions'], ans: 0, exp: 'LoRA freezes W0 and optimizes only low-rank decomposition matrices A (r×k) and B (d×r), cutting trainable parameters and optimizer states by >95%.' },
        { type: 'mcq', diff: 'intermediate', topic: 'LLM Serving', q: 'What problem does PagedAttention in vLLM solve during high-concurrency LLM inference?', opts: ['Eliminates KV-cache memory fragmentation by storing keys/values in non-contiguous blocks', 'Compresses model weights to 1-bit binary tensors', 'Replaces rotary position embeddings with absolute embeddings', 'Caches final HTTP responses in Redis'], ans: 0, exp: 'PagedAttention partitions KV-cache into fixed-size memory blocks mapped via a block table, eliminating pre-allocated contiguous memory waste and boosting batch throughput.' },
        { type: 'mcq', diff: 'intermediate', topic: 'RAG Architecture', q: 'Why does hybrid retrieval (BM25 lexical + dense vector embeddings) outperform dense-only search in technical domains?', opts: ['BM25 preserves exact part numbers, acronyms, and rare identifiers that dense embeddings blur', 'BM25 runs on GPUs 100x faster than vector search', 'Dense embeddings cannot index English text', 'Hybrid search eliminates the need for chunking'], ans: 0, exp: 'Dense embeddings capture semantic similarity but can miss exact token matches like error codes or model numbers; combining BM25 + dense via Reciprocal Rank Fusion captures both.' },
        { type: 'mcq', diff: 'intermediate', topic: 'Quantization', q: 'How does AWQ (Activation-Aware Weight Quantization) preserve accuracy at INT4 precision?', opts: ['Protects the ~1% salient weight channels identified by activation magnitudes from aggressive quantization', 'Trains the entire network from scratch in INT4', 'Quantizes only bias vectors while keeping weights in FP32', 'Doubles the sequence context window'], ans: 0, exp: 'AWQ observes activation distributions rather than weights alone, scaling salient channels so INT4 quantization introduces minimal perplexity degradation.' },
        { type: 'mcq', diff: 'intermediate', topic: 'ONNX Runtime', q: 'What is the main advantage of exporting a PyTorch model to ONNX Runtime with graph optimizations?', opts: ['Operator fusion (Conv+BN+ReLU) and hardware-specific execution providers reduce inference overhead', 'It automatically collects new training labels', 'It converts supervised models into reinforcement learning agents', 'It increases parameter count for higher accuracy'], ans: 0, exp: 'ONNX Runtime fuses adjacent operators, eliminates Python interpreter overhead, and targets TensorRT/OpenVINO/CPU AVX512 execution providers.' },
        { type: 'mcq', diff: 'intermediate', topic: 'Reranking', q: 'Why are Cross-Encoders used as a second-stage reranker rather than for initial retrieval over 1M documents?', opts: ['Cross-encoders jointly attend across query+document pairs, giving higher accuracy but O(N) inference cost', 'Cross-encoders cannot output similarity scores', 'Bi-encoders require GPU while cross-encoders only run on TPU', 'Cross-encoders only accept 10-word documents'], ans: 0, exp: 'Bi-encoders precompute document embeddings offline for fast ANN lookup; Cross-Encoders score top-50 candidates jointly for high-precision ranking.' },
        { type: 'mcq', diff: 'intermediate', topic: 'Drift Monitoring', q: 'Which statistical test detects covariate shift in continuous input features without ground-truth labels?', opts: ['Population Stability Index (PSI) or two-sample Kolmogorov-Smirnov / Wasserstein distance', 'Confusion matrix accuracy', 'BLEU score', 'Training loss slope'], ans: 0, exp: 'PSI, KS, and Wasserstein metrics compare live production input feature distributions against the training reference baseline without needing delayed labels.' },
        { type: 'mcq', diff: 'intermediate', topic: 'Speculative Decoding', q: 'How does speculative decoding accelerate autoregressive LLM generation without changing output distribution?', opts: ['A fast draft model proposes K tokens that the target model verifies in parallel in one forward pass', 'It skips every second transformer layer', 'It reduces vocabulary size to 1,000 tokens', 'It uses greedy temperature=0 sampling exclusively'], ans: 0, exp: 'Rejection sampling verifies draft tokens against the target model probabilities in parallel, guaranteeing mathematically identical output distribution with 2–3x speedup.' },
        { type: 'mcq', diff: 'intermediate', topic: 'FastAPI ML Serving', q: 'Why should CPU-bound PyTorch/ONNX inference inside an async FastAPI endpoint NOT run directly on the main asyncio event loop?', opts: ['Synchronous compute blocks the single-threaded event loop, stalling health checks and concurrent requests', 'FastAPI forbids importing torch in async functions', 'Async endpoints automatically run on GPU', 'Event loops corrupt floating-point precision'], ans: 0, exp: 'Blocking CPU/GPU calls inside `async def` freeze the uvicorn event loop; use `def` endpoints (threadpool) or dedicated worker queues/dynamic batchers.' },
        { type: 'mcq', diff: 'intermediate', topic: 'Vector Databases', q: 'In HNSW (Hierarchical Navigable Small World) vector indexing, increasing `efSearch` trades off what?', opts: ['Higher recall accuracy at the cost of higher query latency', 'Lower disk usage at the cost of lower dimension', 'Faster index build time with zero memory overhead', 'Exact brute-force search with O(1) complexity'], ans: 0, exp: 'Larger `efSearch` explores more candidate neighbors during graph traversal, improving top-k recall while increasing query latency.' },
        // 5 Technical Knowledge
        { type: 'technical', diff: 'advanced', topic: 'KV-Cache Memory Math', q: 'For a 7B model (32 layers, 32 heads, head_dim=128) in FP16 (2 bytes), how much KV-cache memory does a single 4,096-token sequence require?', opts: ['~2.0 GB (2 × 32 × 32 × 128 × 4096 × 2 bytes)', '~16 MB', '~64 GB', '~128 KB'], ans: 0, exp: 'Per token KV size = 2 (K&V) × 32 layers × 32 heads × 128 dim × 2 bytes = 524,288 bytes (0.5 MB); × 4,096 tokens = 2,048 MB (2.0 GB).' },
        { type: 'technical', diff: 'advanced', topic: 'Grouped-Query Attention', q: 'How does Grouped-Query Attention (GQA) improve LLM inference efficiency compared to Multi-Head Attention (MHA)?', opts: ['Multiple query heads share fewer Key/Value head groups, shrinking KV-cache size and memory bandwidth', 'It removes query projections entirely', 'It increases KV-cache size by 8x for better recall', 'It restricts attention to a 4-token window'], ans: 0, exp: 'GQA shares K and V projections across groups of query heads (e.g., 8 KV heads for 32 Q heads), reducing KV-cache footprint by 4x with near-MHA quality.' },
        { type: 'technical', diff: 'advanced', topic: 'QLoRA Internals', q: 'What are the two core innovations introduced by QLoRA?', opts: ['4-bit NormalFloat (NF4) quantization + Double Quantization with paged optimizers', '8-bit integer activations + pruning', 'Knowledge distillation + RLHF', 'Float64 master weights + gradient checkpointing removal'], ans: 0, exp: 'QLoRA introduces information-theoretically optimal NF4 for normally distributed weights, quantizes the quantization constants (double quantization), and uses CUDA unified memory paging.' },
        { type: 'technical', diff: 'advanced', topic: 'RAG Evaluation (RAGAS)', q: 'Which RAGAS metric specifically detects whether the generated answer contains claims unsupported by the retrieved context?', opts: ['Faithfulness', 'Context Recall', 'Embedding Cosine Drift', 'Token Perplexity'], ans: 0, exp: 'Faithfulness decomposes the LLM response into atomic claims and verifies each claim against the retrieved context passages.' },
        { type: 'technical', diff: 'advanced', topic: 'Shadow Deployment', q: 'In production MLOps, what is a shadow deployment?', opts: ['Mirroring live production traffic to a candidate model asynchronously without exposing its predictions to users', 'Shutting down the old model immediately during peak traffic', 'Training on test set labels in real time', 'Serving random predictions to 50% of users'], ans: 0, exp: 'Shadow deployments log candidate model latency, errors, and prediction drift on real traffic with zero user-facing risk before canary rollout.' },
        // 5 Scenario-Based
        { type: 'scenario', diff: 'advanced', topic: 'RAG Hallucination Debugging', q: 'Your enterprise RAG system retrieves the right policy PDF, yet the LLM still hallucinates numbers when tables span multiple pages. What architectural fix resolves this?', opts: ['Use layout-aware markdown/HTML table chunking with parent-document context expansion', 'Increase LLM temperature from 0.1 to 0.9', 'Reduce top-k retrieved chunks to k=1', 'Switch from cosine similarity to Euclidean distance only'], ans: 0, exp: 'Naive fixed-token splitting shreds multi-row tables; structure-aware table parsing + parent-chunk retrieval preserves full table headers and rows.' },
        { type: 'scenario', diff: 'advanced', topic: 'Latency Tail Spike', q: 'Your vision API has p50 latency of 18 ms, but p99 spikes to 480 ms every 30 seconds on GPU. What is the prime suspect?', opts: ['Unbounded dynamic input image resolutions triggering CUDA kernel recompilation / memory allocation', 'CPU fan speed fluctuation', 'DNS lookup on localhost', 'JSON serialization of a 10-byte response'], ans: 0, exp: 'Varying input tensor shapes cause cuDNN algorithm benchmarking and allocator fragmentation; resize/pad inputs to fixed bucket shapes and warm up TensorRT/ONNX.' },
        { type: 'scenario', diff: 'advanced', topic: 'LoRA Underfitting', q: 'After QLoRA fine-tuning on domain SQL generation, the model copies prompt formatting but fails complex joins. Which adjustment helps most?', opts: ['Apply LoRA to all linear projections (q, k, v, o, gate, up, down) and increase rank r from 8 to 32', 'Lower rank r to 1 and freeze MLP layers', 'Reduce training dataset to 20 examples', 'Set weight decay to 10.0'], ans: 0, exp: 'Targeting MLP projections alongside attention projections at higher rank (r=16–64) substantially boosts complex reasoning and syntax generation.' },
        { type: 'scenario', diff: 'advanced', topic: 'Concept Drift Response', q: 'A fraud detection model’s feature distributions look unchanged (low PSI), yet precision drops by 18% over two months. What happened?', opts: ['Concept drift: the relationship P(Y|X) changed as fraudsters adapted tactics', 'Covariate shift in input scaling', 'GPU driver regression', 'Docker container disk full'], ans: 0, exp: 'When input X distributions stay constant but fraud patterns evolve, P(Y|X) shifts (concept drift), requiring fresh labeled samples and retraining.' },
        { type: 'scenario', diff: 'advanced', topic: 'OOM Under Concurrency', q: 'A vLLM server works for 1 user but crashes with CUDA OOM at 32 concurrent requests. Which parameter should you tune first?', opts: ['Lower `gpu_memory_utilization` (e.g., 0.85) and cap `max_model_len` / `max_num_seqs`', 'Set `tensor_parallel_size` to 8 on a single GPU', 'Disable KV-cache completely', 'Switch weights from FP16 to FP32'], ans: 0, exp: 'Capping `max_model_len` and `max_num_seqs` bounds peak KV-cache block allocation under burst concurrency.' },
        // 5 Practical Problem-Solving
        { type: 'practical', diff: 'advanced', topic: 'Throughput Calculation', q: 'An inference batch of 16 images takes 32 ms end-to-end on a GPU. What is the throughput in images/sec and per-image amortized latency?', opts: ['500 images/sec throughput; 2.0 ms amortized latency per image', '32 images/sec; 16 ms latency', '160 images/sec; 5.0 ms latency', '1,000 images/sec; 1.0 ms latency'], ans: 0, exp: 'Throughput = 16 images / 0.032 s = 500 images/sec; amortized latency = 32 ms / 16 = 2.0 ms/image.' },
        { type: 'practical', diff: 'advanced', topic: 'LoRA Parameter Count', q: 'A transformer linear layer has shape (4096, 4096). Adding a LoRA adapter with rank r=16 adds how many parameters?', opts: ['131,072 (4096×16 + 16×4096)', '16,777,216', '65,536', '262,144'], ans: 0, exp: 'Matrix A (16 × 4096 = 65,536) + Matrix B (4096 × 16 = 65,536) = 131,072 parameters (<0.8% of the original 16.7M layer).' },
        { type: 'practical', diff: 'advanced', topic: 'Reciprocal Rank Fusion', q: 'In RRF (score = 1 / (k + rank)) with k=60, a document ranks #1 in BM25 and #4 in vector search. What is its fused RRF score?', opts: ['1/61 + 1/64 ≈ 0.0320', '1/1 + 1/4 = 1.2500', '1/60 = 0.0167', '5 / 120 = 0.0417'], ans: 0, exp: 'RRF sums 1/(60 + 1) + 1/(60 + 4) = 0.01639 + 0.01563 = 0.03202.' },
        { type: 'practical', diff: 'advanced', topic: 'Quantization Footprint', q: 'Approximately how much GPU VRAM is needed just to hold the weights of a 7B parameter model quantized to 4-bit (INT4)?', opts: ['~3.5 to 4.0 GB', '~14.0 GB', '~28.0 GB', '~0.8 GB'], ans: 0, exp: '7 billion parameters × 0.5 bytes (4 bits) = 3.5 GB plus ~0.3–0.5 GB quantization scales/zeros overhead.' },
        { type: 'practical', diff: 'advanced', topic: 'Dynamic Batching Timeout', q: 'Your SLA requires total API latency < 80 ms, and a batch of 8 takes 45 ms on GPU. What is the maximum safe queue wait timeout for dynamic batching?', opts: ['~25–30 ms (leaving ~5–10 ms for network/serialization)', '75 ms', '120 ms', '0 ms'], ans: 0, exp: 'Total latency = queue_wait + inference (45 ms) + overhead (~5 ms) < 80 ms, capping queue wait at ~25–30 ms.' },
      ]),
    },
    {
      stageNumber: 3,
      stageCode: 'Stage 03 · Capstone Portfolio & ATS Resume',
      title: 'Capstone Portfolio & ATS Resume',
      duration: 'Weeks 8–10',
      subtitle: 'Become career-ready',
      overview:
        'Architect, ship, and document an end-to-end production AI/ML capstone system with reproducible benchmarks, error analysis, architecture diagrams, and an ATS-optimized engineering resume.',
      activities: [
        'Build and deploy a complete end-to-end AI/ML application (e.g., GraphRAG assistant, edge VLM inspector, or fine-tuned domain agent).',
        'Run systematic ablation benchmarks comparing baseline vs. optimized model accuracy, latency, and cost.',
        'Author a clean architectural README with system diagrams, failure-mode analysis, and reproducible Docker setup.',
        'Generate an ATS-scored resume highlighting quantified engineering metrics (latency, F1, throughput, cost savings).',
        'Complete a mock system-design & ML debugging defense interview.',
      ],
      deliverable: 'Deployed capstone repository + quantified benchmark report + ATS-ready AI/ML Engineer resume.',
      aiTutorRole: 'AI Capstone & Career Mentor',
      aiTutorPrompt: `Act as a senior engineering project mentor, technical interviewer, and career advisor specializing in AI / Machine Learning Engineer.
I have completed the first two learning stages. Help me demonstrate professional-level practical knowledge.
Guide me through:
1. Select a relevant real-world AI/ML capstone project (e.g., Hybrid GraphRAG with citation verification, quantized edge vision system, or multi-agent workflow with guardrails).
2. Define the project problem, SLA targets, and evaluation metrics.
3. Identify suitable tools and technologies (PyTorch, vLLM/ONNX, Qdrant/Neo4j, FastAPI, Docker).
4. Prepare the end-to-end system architecture and data workflow.
5. Implement the complete project independently.
6. Perform testing, ablation benchmarks, and failure-mode validation.
7. Document the technical implementation with architecture diagrams.
8. Prepare a professional project report.
9. Create a portfolio presentation.
10. Prepare an ATS-friendly resume with quantified impact bullets.
11. Conduct a technical ML system-design mock interview.
12. Evaluate my ability to explain and defend my architectural trade-offs.
Evaluate my work based on technical accuracy, implementation, problem-solving, documentation, and presentation.
Do not mark my project complete until I provide evidence of implementation and pass the final assessment.
My target is to complete Stage 03: Capstone Portfolio & Career Readiness.`,
      passScore: 20,
      questions: makeQuestions('aiml-s3', [
        // 10 MCQs
        { type: 'mcq', diff: 'advanced', topic: 'ML System Design', q: 'In a multi-stage recommendation or search architecture, why do production systems separate Candidate Generation (Retrieval) from Ranking?', opts: ['Retrieval narrows millions of items in <15 ms using lightweight embeddings; Ranking applies heavy cross-features on top-100', 'Retrieval requires human moderators for every query', 'Ranking cannot use neural networks', 'Separating stages doubles GPU memory consumption'], ans: 0, exp: 'Two-stage retrieval + ranking balances sub-50 ms scale over millions of items with rich interaction features on the top candidates.' },
        { type: 'mcq', diff: 'advanced', topic: 'Guardrails & Safety', q: 'Which architectural pattern prevents prompt-injection attacks from hijacking tool-calling agents in RAG applications?', opts: ['Strict privilege separation, parameterized tool schemas, and an input/output NLI guardrail classifier', 'Increasing system prompt length to 10,000 words', 'Setting temperature to 1.0', 'Allowing arbitrary SQL/shell execution from LLM text'], ans: 0, exp: 'Untrusted retrieved text must never have direct execution authority; enforce strict schema validation, least-privilege tokens, and guardrail classifiers.' },
        { type: 'mcq', diff: 'advanced', topic: 'Error Analysis', q: 'After shipping a capstone classifier, what is the highest-leverage post-evaluation engineering step?', opts: ['Slice-based error analysis on high-cost failure modes to guide targeted data collection or threshold tuning', 'Retraining with 10 different random seeds hoping for +0.2% luck', 'Deleting misclassified samples from the test set', 'Hiding confidence scores from the API'], ans: 0, exp: 'Analyzing errors by data slice (e.g., lighting, length, rare classes) reveals systematic weaknesses that targeted data or post-processing fixes.' },
        { type: 'mcq', diff: 'advanced', topic: 'AI FinOps', q: 'Which combination reduces LLM inference API/GPU cost by >70% in production customer support bots?', opts: ['Semantic response caching + prompt compression + routing simple queries to a distilled 3B/8B model', 'Running a 70B FP32 model for every greeting', 'Disabling KV-cache reuse', 'Sending full raw HTML pages in every prompt'], ans: 0, exp: 'Semantic caching serves repeated queries at zero LLM cost, while model routing sends routine intents to small fast models.' },
        { type: 'mcq', diff: 'advanced', topic: 'ATS Resume Engineering', q: 'Which resume bullet demonstrates strongest senior AI/ML engineering impact?', opts: ['Quantized 7B QLoRA model to INT4 via AWQ, cutting p95 latency from 410 ms to 95 ms and GPU cost by 62% at 96.1% F1', 'Worked on machine learning models and used Python and PyTorch', 'Responsible for training AI models for the team', 'Familiar with transformers, RAG, and deep learning'], ans: 0, exp: 'ATS and hiring managers prioritize specific techniques (QLoRA, AWQ INT4) paired with concrete before/after business & latency metrics.' },
        { type: 'mcq', diff: 'advanced', topic: 'CI/CD for ML', q: 'What should an automated CI regression gate verify before merging a new model checkpoint?', opts: ['Golden-dataset quality thresholds, slice parity, latency budget, and deterministic schema outputs', 'Only that the Python file has zero comments', 'That training loss reached exactly 0.000', 'That Docker image size exceeds 20 GB'], ans: 0, exp: 'ML CI gates prevent silent quality regressions on critical slices or latency SLA breaches before deployment.' },
        { type: 'mcq', diff: 'advanced', topic: 'Human-in-the-Loop', q: 'How should an active-learning feedback loop select production predictions for human annotation?', opts: ['Sample high-uncertainty / low-margin predictions and guardrail flags rather than uniform random traffic', 'Label only predictions with 99.99% confidence', 'Never retrain after initial launch', 'Discard user thumbs-down feedback'], ans: 0, exp: 'Uncertain boundary cases carry maximum information gain per annotation rupee.' },
        { type: 'mcq', diff: 'advanced', topic: 'Reproducibility', q: 'Which artifacts are essential to reproduce an ML experiment 6 months later?', opts: ['Pinned lockfile, Git commit hash, dataset version/hash, hyperparameter config, and random seeds', 'Only the final saved .pt weights file', 'A screenshot of the terminal loss curve', 'The model class name alone'], ans: 0, exp: 'Reproducibility requires versioning code, environment dependencies, data snapshot hashes, and exact hyperparameters together.' },
        { type: 'mcq', diff: 'advanced', topic: 'Canary Rollouts', q: 'During a 5% canary rollout of a new ranking model, latency is healthy but user click-through drops 12%. What should happen?', opts: ['Automated metric-based rollback to the previous stable model version', 'Immediately route 100% traffic to the new model', 'Disable monitoring alerts', 'Manually edit test metrics'], ans: 0, exp: 'Canary rollouts exist to catch online business metric regressions early and trigger automated rollback.' },
        { type: 'mcq', diff: 'advanced', topic: 'Technical Defense', q: 'In a capstone interview, how should you defend choosing an 8B fine-tuned model over a proprietary frontier API?', opts: ['Present benchmark parity on your domain task alongside data privacy compliance, deterministic latency, and 5x lower unit cost', 'Claim open models are always smarter on every task', 'Say you did not know how to call an API', 'Ignore latency and cost trade-offs'], ans: 0, exp: 'Strong engineers justify architecture choices with empirical task benchmarks, privacy/sovereignty requirements, and unit economics.' },
        // 5 Technical Knowledge
        { type: 'technical', diff: 'advanced', topic: 'Threshold Optimization', q: 'In a fraud/medical triage model where a False Negative costs 10x more than a False Positive, how do you set the decision threshold?', opts: ['Sweep thresholds on validation PR curve to minimize expected cost: 10×FN + 1×FP', 'Always keep default threshold at 0.50', 'Set threshold to 0.99', 'Optimize raw accuracy'], ans: 0, exp: 'Optimal Bayes decision threshold for asymmetric cost ratio C_FN / C_FP = 10 is p* = 1 / (1 + 10) ≈ 0.091 on calibrated probabilities.' },
        { type: 'technical', diff: 'advanced', topic: 'Model Distillation', q: 'In response-based knowledge distillation, why is softmax temperature T > 1 used on teacher logits?', opts: ['Softens peaky probability distributions to expose dark-knowledge similarity across non-target classes', 'Speeds up disk serialization', 'Converts regression into clustering', 'Eliminates student backpropagation'], ans: 0, exp: 'Higher temperature T reveals relative inter-class similarities in teacher logits, providing richer supervision than hard one-hot labels.' },
        { type: 'technical', diff: 'advanced', topic: 'Feature Store Consistency', q: 'What problem does an online/offline Feature Store solve in real-time ML systems?', opts: ['Prevents training-serving skew by computing identical point-in-time feature transformations offline and online', 'Replaces Git version control', 'Compresses PNG images into MP4', 'Eliminates database indexing'], ans: 0, exp: 'Point-in-time joins prevent future data leakage in offline training while serving low-latency precomputed features online.' },
        { type: 'technical', diff: 'advanced', topic: 'Circuit Breakers', q: 'When an LLM provider or vector DB experiences elevated 5xx timeouts, what resilience pattern protects your API?', opts: ['Exponential backoff with jitter, circuit breaker, and graceful fallback to cached/BM25 results', 'Infinite tight retry loop with 0 ms delay', 'Crashing the entire web server', 'Returning raw stack traces to end users'], ans: 0, exp: 'Circuit breakers stop cascading timeouts and degrade gracefully to deterministic fallback responses.' },
        { type: 'technical', diff: 'advanced', topic: 'Embedding Drift', q: 'When upgrading the embedding model in a production vector database, what migration step is mandatory?', opts: ['Re-embed the entire document corpus into a new index collection before switching query traffic', 'Query old vectors with the new embedding model directly', 'Truncate new vectors to match old norms without re-embedding', 'Skip re-indexing to save compute'], ans: 0, exp: 'Different embedding models occupy incompatible latent vector spaces; mixing query and document vectors from different models destroys recall.' },
        // 5 Scenario-Based
        { type: 'scenario', diff: 'advanced', topic: 'Capstone Architecture Trade-off', q: 'You are building a real-time document QA system for 50,000 legal contracts with strict zero-data-retention requirements. Which stack is best justified?', opts: ['Self-hosted Qwen/Llama-3 8B via vLLM + Qdrant hybrid search + BGE cross-encoder inside private VPC', 'Public third-party chat UI with manual copy-paste', 'Training a word2vec model from scratch without an LLM', 'Storing all 50,000 PDFs inside a single system prompt'], ans: 0, exp: 'Private VPC deployment with vLLM + hybrid vector/BM25 retrieval satisfies zero data egress, low latency, and 50k-document scale.' },
        { type: 'scenario', diff: 'advanced', topic: 'Silent Failure in Production', q: 'Your deployed image classifier returns HTTP 200 for every request, but accuracy silently drops to random guessing after an upstream mobile app update. What happened?', opts: ['Upstream client switched image channel order (RGB vs BGR) or pixel normalization range [0,255] vs [0,1]', 'Kubernetes pod restarted', 'SSL certificate renewed', 'Git branch was renamed'], ans: 0, exp: 'Input preprocessing mismatches (RGB/BGR swap or scaling) produce valid tensor shapes and HTTP 200s while corrupting predictions; input distribution assertions catch this immediately.' },
        { type: 'scenario', diff: 'advanced', topic: 'Long-Context vs RAG', q: 'A stakeholder asks why not stuff 200 pages into a long-context LLM prompt instead of using RAG. What empirical trade-off do you present?', opts: ['RAG reduces per-query token cost by ~20x, cuts TTFT latency from seconds to <200 ms, and avoids lost-in-the-middle recall degradation', 'Long-context models cannot read PDFs', 'RAG uses zero storage', 'Long-context prompts are free'], ans: 0, exp: 'Processing 100k+ tokens per query incurs high prefill latency, linear KV cost, and middle-context attention dilution compared to targeted top-k retrieval.' },
        { type: 'scenario', diff: 'advanced', topic: 'A/B Test Sample Sizing', q: 'Your new search reranker improves offline NDCG@10 by +3.5%. In online A/B testing, conversions look flat after 2 days with 400 users. What is your conclusion?', opts: ['The test is statistically underpowered; compute required sample size for minimum detectable effect before concluding', 'Delete the reranker immediately', 'Declare a 50% revenue increase', 'Stop logging user events'], ans: 0, exp: 'Small sample sizes have wide confidence intervals; power analysis determines the sample count needed to detect a 1–3% conversion lift reliably.' },
        { type: 'scenario', diff: 'advanced', topic: 'Portfolio Differentiation', q: 'Two candidates built RAG chatbots. Candidate A shows a default UI screenshot; Candidate B shows a 30-query RAGAS evaluation table, latency breakdown, and failure-case fixes. Why does Candidate B stand out?', opts: ['Candidate B demonstrates measurable engineering rigor, observability, and iterative optimization rather than tutorial assembly', 'Candidate B used more CSS colors', 'Candidate A wrote too much documentation', 'Evaluations are irrelevant to ML roles'], ans: 0, exp: 'Hiring teams differentiate engineers by how they measure, debug, and optimize system quality under constraints.' },
        // 5 Practical Problem-Solving
        { type: 'practical', diff: 'advanced', topic: 'Expected Cost Calculation', q: 'On 1,000 test cases (100 positive, 900 negative), Model A has 90 TP, 10 FN, 45 FP. With FN cost = ₹500 and FP cost = ₹50, what is Model A’s total error cost?', opts: ['₹7,250 (10×₹500 + 45×₹50)', '₹5,000', '₹2,250', '₹55,000'], ans: 0, exp: 'Total cost = (10 False Negatives × ₹500) + (45 False Positives × ₹50) = ₹5,000 + ₹2,250 = ₹7,250.' },
        { type: 'practical', diff: 'advanced', topic: 'API Cost Estimation', q: 'A RAG pipeline processes 10,000 queries/day with 1,500 input tokens and 300 output tokens per query. At $0.20/1M input and $0.60/1M output tokens, what is the daily LLM token cost?', opts: ['$4.80/day ($3.00 input + $1.80 output)', '$48.00/day', '$0.48/day', '$18.00/day'], ans: 0, exp: 'Input: 15M tokens × $0.20/1M = $3.00; Output: 3M tokens × $0.60/1M = $1.80; Total = $4.80/day.' },
        { type: 'practical', diff: 'advanced', topic: 'SLA Latency Budgeting', q: 'For a 250 ms end-to-end SLA: API gateway takes 10 ms, embedding takes 15 ms, vector search takes 20 ms, reranker takes 35 ms. How much budget remains for LLM TTFT + network?', opts: ['170 ms', '80 ms', '210 ms', '45 ms'], ans: 0, exp: '250 - (10 + 15 + 20 + 35) = 250 - 80 = 170 ms remaining budget.' },
        { type: 'practical', diff: 'advanced', topic: 'Cache Hit Savings', q: 'Adding a semantic cache achieves a 35% hit rate (5 ms latency) vs 400 ms uncached LLM latency. What is the new average response latency?', opts: ['261.75 ms (0.35×5 + 0.65×400)', '140.00 ms', '395.00 ms', '202.50 ms'], ans: 0, exp: 'Expected latency = 0.35 × 5 ms + 0.65 × 400 ms = 1.75 + 260 = 261.75 ms (34.5% latency reduction).' },
        { type: 'practical', diff: 'advanced', topic: 'Precision-Recall Tradeoff', q: 'A classifier outputs TP = 80, FP = 20, FN = 20. What are its Precision, Recall, and F1-score?', opts: ['Precision = 0.80, Recall = 0.80, F1 = 0.80', 'Precision = 0.80, Recall = 0.64, F1 = 0.71', 'Precision = 0.90, Recall = 0.80, F1 = 0.85', 'Precision = 0.75, Recall = 0.75, F1 = 0.75'], ans: 0, exp: 'Precision = 80/(80+20) = 0.80; Recall = 80/(80+20) = 0.80; F1 = 2×(0.8×0.8)/(0.8+0.8) = 0.80.' },
      ]),
    },
  ],
};

export const DATA_SCIENTIST_PROGRAM: RoleLearningProgram = {
  roleId: 'data-scientist',
  roleTitle: 'Data Scientist',
  stages: [
    {
      stageNumber: 1,
      stageCode: 'Stage 01 · Core Foundations',
      title: 'Core Foundations',
      duration: 'Weeks 1–3',
      subtitle: 'Learn the fundamentals',
      overview:
        'Master Python data manipulation, complex SQL window/CTE analytics, probability distributions, statistical hypothesis testing, data cleaning, and Scikit-Learn baseline modeling.',
      activities: [
        'Write analytical SQL queries using CTEs, window functions (LAG, LEAD, RANK), and cohort retention tables.',
        'Perform exploratory data analysis (EDA), missing-value diagnostics (MCAR/MAR/MNAR), and outlier handling in Pandas.',
        'Formulate and run parametric & non-parametric hypothesis tests with p-value and confidence interval interpretation.',
        'Build leak-free Scikit-Learn ColumnTransformer pipelines with cross-validation.',
        'Deliver a baseline predictive model with documented baseline metrics and EDA findings.',
      ],
      deliverable: 'A verified baseline data analysis and prediction exercise with SQL cohort queries & Scikit-Learn pipeline.',
      aiTutorRole: 'AI Foundation Tutor',
      aiTutorPrompt: `Act as an expert engineering professor and personal AI tutor specializing in Data Scientist.
My goal is to become a skilled Data Scientist from beginner to intermediate level.
Teach me according to the following learning structure:
1. Explain each fundamental concept in simple language (Python/Pandas, Analytical SQL, Probability & Distributions, Statistical Hypothesis Testing, Data Cleaning & Leakage Prevention, Scikit-Learn Fundamentals).
2. Start with prerequisites and gradually move to advanced concepts.
3. Provide real-world engineering and business examples.
4. Recommend free learning resources and documentation.
5. Give practical exercises after every topic.
6. Explain difficult concepts using diagrams, examples, and step-by-step explanations.
7. Ask me questions to check my understanding.
8. Evaluate my answers and explain mistakes.
9. Give me a mini-project related to this topic.
10. Track my learning progress.
For every topic, provide:
- Topic name
- Learning objectives
- Detailed explanation
- Tools required
- Practical exercises
- Expected learning outcome
- Assessment questions
Do not skip prerequisites. Teach one topic at a time and wait for my response before proceeding.
My target is to complete Stage 01: Core Foundations successfully.`,
      passScore: 20,
      questions: makeQuestions('ds-s1', [
        // 10 MCQs
        { type: 'mcq', diff: 'foundational', topic: 'Analytical SQL', q: 'What is the key difference between RANK() and DENSE_RANK() in SQL window functions?', opts: ['RANK() leaves gaps after ties (1, 1, 3), whereas DENSE_RANK() assigns consecutive integers (1, 1, 2)', 'DENSE_RANK() ignores ORDER BY clauses', 'RANK() only works on primary keys', 'DENSE_RANK() filters out NULL values automatically'], ans: 0, exp: 'RANK() skips subsequent rank numbers after ties, while DENSE_RANK() increments by 1 without gaps.' },
        { type: 'mcq', diff: 'foundational', topic: 'Statistical Inference', q: 'What does a 95% confidence interval for a sample mean actually represent?', opts: ['95% of intervals constructed identically from repeated random samples would contain the true population parameter', 'There is a 95% probability the sample mean equals zero', '95% of raw data points fall inside the interval', 'The p-value is equal to 0.95'], ans: 0, exp: 'In frequentist statistics, the population parameter is fixed; 95% refers to the long-run coverage rate of the interval procedure.' },
        { type: 'mcq', diff: 'foundational', topic: 'Missing Data', q: 'When missingness in income depends on observed age and education but not on the unobserved income value itself, what mechanism is this?', opts: ['Missing At Random (MAR)', 'Missing Completely At Random (MCAR)', 'Missing Not At Random (MNAR)', 'Deterministic Truncation'], ans: 0, exp: 'MAR occurs when the probability of missingness is fully explained by observed variables in the dataset.' },
        { type: 'mcq', diff: 'foundational', topic: 'Scikit-Learn Pipelines', q: 'Why is wrapping imputers, encoders, and models inside sklearn.pipeline.Pipeline critical during cross-validation?', opts: ['It fits transformers exclusively on each training fold, preventing validation fold leakage', 'It converts all models into gradient boosted trees', 'It removes the need for a held-out test set', 'It executes SQL queries inside PostgreSQL'], ans: 0, exp: 'Pipeline ensures fit_transform runs only on K-1 training folds and transform runs on the held-out fold.' },
        { type: 'mcq', diff: 'foundational', topic: 'Probability Distributions', q: 'Which distribution models the number of rare independent events occurring in a fixed time interval?', opts: ['Poisson distribution', 'Uniform distribution', 'Beta distribution', 'Student-t distribution'], ans: 0, exp: 'The Poisson distribution models discrete counts of independent events occurring at a constant average rate λ.' },
        { type: 'mcq', diff: 'foundational', topic: 'Hypothesis Testing', q: 'Which error occurs when you reject a true null hypothesis (false positive)?', opts: ['Type I error (controlled by significance level α)', 'Type II error (β)', 'Multicollinearity error', 'Heteroscedasticity'], ans: 0, exp: 'Type I error (α) is falsely rejecting H0 when no real effect exists.' },
        { type: 'mcq', diff: 'foundational', topic: 'Regression Diagnostics', q: 'What does high Variance Inflation Factor (VIF > 10) indicate in linear/logistic regression?', opts: ['Severe multicollinearity among predictor features inflating coefficient variance', 'Target variable leakage', 'Non-normal residual outliers only', 'Perfect out-of-sample generalization'], ans: 0, exp: 'High VIF means a predictor is strongly linearly predicted by other features, making coefficient estimates unstable.' },
        { type: 'mcq', diff: 'foundational', topic: 'SQL Execution Order', q: 'In SQL query execution order, which clause filters rows AFTER GROUP BY aggregation?', opts: ['HAVING', 'WHERE', 'ON', 'LIMIT'], ans: 0, exp: 'WHERE filters individual rows before aggregation; HAVING filters aggregated groups after GROUP BY.' },
        { type: 'mcq', diff: 'foundational', topic: 'Encoding Categorical Features', q: 'Why is Target Encoding dangerous if computed outside cross-validation folds?', opts: ['It directly leaks target label information from validation rows into training features', 'It cannot handle string columns', 'It creates infinite columns', 'It forces linear regression weights to zero'], ans: 0, exp: 'Target encoding uses target means per category; out-of-fold / smoothed target encoding prevents severe overfitting.' },
        { type: 'mcq', diff: 'foundational', topic: 'Central Limit Theorem', q: 'Under the Central Limit Theorem, the sampling distribution of the sample mean approaches normality as sample size n grows, provided what?', opts: ['Samples are i.i.d. with finite mean and finite variance', 'The underlying population is already Gaussian', 'Sample size is strictly less than 10', 'Features are correlated'], ans: 0, exp: 'CLT holds for any i.i.d. distribution with finite variance as n increases.' },
        // 5 Technical Knowledge
        { type: 'technical', diff: 'intermediate', topic: 'Statistical Power', q: 'Which four quantities are mathematically linked in A/B test power analysis?', opts: ['Sample size (n), significance level (α), statistical power (1-β), and minimum detectable effect (MDE)', 'R-squared, AIC, BIC, and VIF', 'Precision, Recall, F1, and MCC', 'Batch size, epochs, learning rate, and momentum'], ans: 0, exp: 'Fixing any three of {n, α, 1-β, MDE} uniquely determines the fourth.' },
        { type: 'technical', diff: 'intermediate', topic: 'Non-Parametric Tests', q: 'When comparing two independent groups with heavily skewed revenue data and extreme outliers, which test is more robust than a two-sample t-test?', opts: ['Mann-Whitney U test (or bootstrap permutation test)', 'Pearson correlation test', 'Chi-square goodness-of-fit test', 'Durbin-Watson test'], ans: 0, exp: 'Mann-Whitney U evaluates rank orderings without assuming Gaussian normality, resisting extreme revenue outliers.' },
        { type: 'technical', diff: 'intermediate', topic: 'Regularized Regression', q: 'How does Lasso (L1) regularization differ from Ridge (L2) regularization?', opts: ['Lasso drives irrelevant feature coefficients to exact zero, performing embedded feature selection', 'Ridge drives all coefficients to zero', 'Lasso has a closed-form matrix inverse without iteration', 'Ridge cannot be used with standardized features'], ans: 0, exp: 'The L1 diamond constraint intersects axes at corners, producing sparse models with exact zero weights.' },
        { type: 'technical', diff: 'intermediate', topic: 'Time-Series Splitting', q: 'Why must time-series forecasting models use TimeSeriesSplit (expanding/sliding window) instead of random K-Fold CV?', opts: ['Random K-Fold lets future observations train the model to predict the past, violating temporal causality', 'TimeSeriesSplit runs faster on GPUs', 'Random K-Fold cannot shuffle pandas DataFrames', 'Time-series targets have no variance'], ans: 0, exp: 'Temporal leakage makes random K-Fold dramatically over-optimistic on autocorrelated time series.' },
        { type: 'technical', diff: 'intermediate', topic: 'Bayes Theorem', q: 'In Bayes’ theorem P(A|B) = P(B|A)P(A) / P(B), why do rare-event screenings often have low positive predictive value despite 95% sensitivity?', opts: ['A very low base-rate prior P(A) causes false positives from the large negative population to outnumber true positives', 'Sensitivity and specificity always sum to 1', 'Bayes theorem ignores false negatives', 'P(B) is always equal to 1'], ans: 0, exp: 'When prevalence P(A) is 0.5%, even a 5% false-positive rate generates ~10x more false alarms than true cases.' },
        // 5 Scenario-Based
        { type: 'scenario', diff: 'intermediate', topic: 'Simpson’s Paradox', q: 'Overall conversion rate increases in Variant B, yet when segmented by Mobile and Desktop separately, Variant B loses in BOTH segments. What occurred?', opts: ['Simpson’s Paradox caused by unequal traffic mix across device segments', 'Database integer overflow', 'Bonferroni over-correction', 'Multicollinearity in SQL'], ans: 0, exp: 'Confounding segment proportions (e.g., Variant B received much more high-converting Desktop traffic) reverse the aggregate trend.' },
        { type: 'scenario', diff: 'intermediate', topic: 'Correlation vs Causation', q: 'Customers who use your mobile app’s loyalty tab spend 3x more. Marketing wants to claim the tab causes 3x spend. How do you respond?', opts: ['Warn of self-selection bias; high-intent loyal shoppers naturally visit the tab, requiring an A/B or uplift test', 'Agree and multiply the correlation by 3', 'Drop all non-loyalty users from the database', 'Use linear regression without controls to prove causation'], ans: 0, exp: 'Observational correlation conflates treatment effect with baseline user intent (selection bias).' },
        { type: 'scenario', diff: 'intermediate', topic: 'Multiple Testing Problem', q: 'A product manager runs 20 independent A/B metric checks at α=0.05 and celebrates 1 metric with p=0.04. What statistical correction applies?', opts: ['Benjamini-Hochberg (FDR) or Bonferroni correction, since 20×0.05 = 1 expected false positive by chance', 'Lower sample size by half', 'Switch to one-tailed p-values', 'Ignore the other 19 metrics'], ans: 0, exp: 'Testing 20 null hypotheses at α=0.05 yields a 1 - 0.95^20 = 64.2% chance of at least one false positive.' },
        { type: 'scenario', diff: 'intermediate', topic: 'Survivor Bias', q: 'Analyzing 5-year retention using only customers still active today shows average tenure is 4.8 years. What bias is present?', opts: ['Survivorship bias from excluding churned historical cohorts', 'Label noise bias', 'Over-regularization', 'Multicollinearity'], ans: 0, exp: 'Conditioning on current active users omits everyone who churned early; cohort survival analysis (Kaplan-Meier) is required.' },
        { type: 'scenario', diff: 'intermediate', topic: 'High-Cardinality IDs', q: 'A decision tree achieves 99% train accuracy using `user_uuid` as a feature. Why is this useless in production?', opts: ['The tree memorizes training user IDs that never generalize to new unseen users', 'UUID strings consume too much RAM', 'Decision trees cannot split strings', 'Logistic regression handles UUIDs automatically'], ans: 0, exp: 'Unique identifiers act as pure memorization keys with zero predictive signal on new customers.' },
        // 5 Practical Problem-Solving
        { type: 'practical', diff: 'intermediate', topic: 'Bayes Screening Calculation', q: 'A disease has 1% prevalence. A test has 90% sensitivity and 90% specificity. If a person tests positive, what is P(Disease | Positive)?', opts: ['~8.3% (0.009 / (0.009 + 0.099))', '90.0%', '50.0%', '1.0%'], ans: 0, exp: 'TP = 0.01 × 0.90 = 0.009; FP = 0.99 × 0.10 = 0.099; P(D|+) = 0.009 / 0.108 = 8.33%.' },
        { type: 'practical', diff: 'intermediate', topic: 'SQL Cohort Query Logic', q: 'To compute each user’s second purchase date in SQL from `orders(user_id, order_date)`, which expression works cleanly?', opts: ['ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY order_date ASC) = 2', 'GROUP BY user_id HAVING COUNT(*) = 2', 'MAX(order_date) - MIN(order_date)', 'WHERE order_date = 2'], ans: 0, exp: 'ROW_NUMBER() partitioned by user_id ordered chronologically assigns row number 2 to each user’s exact second order.' },
        { type: 'practical', diff: 'intermediate', topic: 'Standard Error Math', q: 'If a metric has standard deviation σ = 20 and sample size increases from n = 100 to n = 400, what happens to the Standard Error (σ / sqrt(n))?', opts: ['It halves from 2.0 to 1.0', 'It decreases by 4x from 2.0 to 0.5', 'It doubles from 2.0 to 4.0', 'It stays unchanged at 2.0'], ans: 0, exp: 'SE(100) = 20/10 = 2.0; SE(400) = 20/20 = 1.0 (4x sample size cuts SE in half).' },
        { type: 'practical', diff: 'intermediate', topic: 'Expected Value Decision', q: 'A retention campaign costs ₹100 per user and saves ₹1,200 LTV if a churner stays. Above what churn-save probability lift Δp is targeting profitable?', opts: ['Δp > 8.33% (₹100 / ₹1,200)', 'Δp > 50.0%', 'Δp > 1.0%', 'Δp > 25.0%'], ans: 0, exp: 'Break-even requires Δp × ₹1,200 > ₹100 → Δp > 100/1200 = 8.33%.' },
        { type: 'practical', diff: 'intermediate', topic: 'Log-Loss Calculation', q: 'For a true positive sample (y = 1), Model A predicts p = 0.9 and Model B predicts p = 0.5. How much lower is Model A’s binary log-loss (-ln(p))?', opts: ['0.105 vs 0.693 (Model A is ~6.6x lower loss)', '0.100 vs 0.500', '0.900 vs 0.500', 'Both have identical log-loss'], ans: 0, exp: '-ln(0.9) ≈ 0.1054 whereas -ln(0.5) ≈ 0.6931.' },
      ]),
    },
    {
      stageNumber: 2,
      stageCode: 'Stage 02 · Production Engineering & Standards',
      title: 'Production Engineering & Standards',
      duration: 'Weeks 4–7',
      subtitle: 'Develop professional skills',
      overview:
        'Master gradient boosted trees (XGBoost/LightGBM), SHAP game-theoretic explainability, causal inference (DoWhy/EconML uplift & difference-in-differences), and rigorous online A/B experimentation.',
      activities: [
        'Train and tune XGBoost / LightGBM models with monotonic constraints and probability calibration.',
        'Generate global and local SHAP explanations to validate domain logic and catch spurious proxy features.',
        'Estimate causal treatment effects using Difference-in-Differences (DiD), Propensity Score Matching, or T/X-Learners.',
        'Design an end-to-end A/B experiment using CUPED variance reduction and guardrail metrics.',
        'Document model evaluation, calibration curves, and business ROI sensitivity.',
      ],
      deliverable: 'A benchmarked end-to-end predictive & causal modeling project with SHAP explainability and documented metrics.',
      aiTutorRole: 'AI Professional Engineering Tutor',
      aiTutorPrompt: `Act as a senior industry professional and engineering mentor specializing in Data Scientist.
I have completed the Core Foundations stage. Now train me to work on industry-level engineering problems.
Follow this structure:
1. Teach advanced technical concepts (Gradient Boosting XGBoost/LightGBM, Probability Calibration, SHAP Explainability, Causal Inference & Uplift Modeling, CUPED A/B Testing).
2. Explain professional tools and technologies.
3. Demonstrate real-world industry workflows.
4. Teach applicable industry standards and best practices.
5. Give realistic engineering problem statements.
6. Guide me through practical implementation.
7. Teach debugging, testing, optimization, and troubleshooting.
8. Provide intermediate and advanced assignments.
9. Review my work and identify technical weaknesses.
10. Prepare me for professional technical interviews.
For every assignment, provide:
- Problem statement
- Requirements
- Tools and technologies
- Implementation guidance
- Testing criteria
- Expected results
- Evaluation rubric
Do not simply provide completed solutions. Encourage me to implement, explain, and defend my decisions.
My target is to complete Stage 02: Production Engineering & Standards.`,
      passScore: 20,
      questions: makeQuestions('ds-s2', [
        // 10 MCQs
        { type: 'mcq', diff: 'intermediate', topic: 'SHAP Explainability', q: 'What mathematical property guarantees that SHAP feature attributions sum exactly to f(x) - E[f(X)]?', opts: ['Local accuracy (additivity) from cooperative game theory Shapley values', 'Gaussian orthogonality', 'L2 norm unit scaling', 'Linear independence of features'], ans: 0, exp: 'Shapley values uniquely satisfy local accuracy, missingness, and consistency, summing to the exact difference between the instance prediction and expected baseline.' },
        { type: 'mcq', diff: 'intermediate', topic: 'Causal Uplift Modeling', q: 'In causal uplift modeling for marketing retention, which customer segment should receive costly discount offers?', opts: ['Persuadables (high positive CATE: buy if treated, churn if untreated)', 'Sure Things (buy regardless of offer)', 'Lost Causes (churn regardless of offer)', 'Sleeping Dogs (negative treatment effect)'], ans: 0, exp: 'Targeting Sure Things wastes margin and targeting Sleeping Dogs hurts conversion; uplift models isolate Persuadables.' },
        { type: 'mcq', diff: 'intermediate', topic: 'A/B Variance Reduction', q: 'How does CUPED (Controlled-experiment Using Pre-Experiment Data) accelerate online A/B tests?', opts: ['Subtracts correlated pre-experiment user baseline covariates to reduce outcome variance and required sample size', 'Increases traffic allocation to 100% treatment', 'Stops the test as soon as p < 0.05 once', 'Replaces randomization with k-means clustering'], ans: 0, exp: 'CUPED uses pre-experiment metrics uncorrelated with treatment assignment to shrink metric variance by 20–50%.' },
        { type: 'mcq', diff: 'intermediate', topic: 'Gradient Boosting', q: 'How does LightGBM’s leaf-wise tree growth differ from XGBoost’s traditional depth-wise growth?', opts: ['LightGBM splits the single leaf with maximum loss reduction, achieving lower loss faster but needing max_depth/num_leaves control', 'LightGBM grows balanced full binary trees only', 'LightGBM does not support categorical features', 'LightGBM uses random split thresholds without gradients'], ans: 0, exp: 'Leaf-wise growth converges faster on large datasets, though `num_leaves` must be constrained to avoid overfitting small samples.' },
        { type: 'mcq', diff: 'intermediate', topic: 'Probability Calibration', q: 'When a boosted tree outputs well-ranked scores (high ROC-AUC) but poorly calibrated probabilities, which post-processing method fixes calibration?', opts: ['Isotonic Regression or Platt (sigmoid) scaling fitted on a held-out calibration split', 'Re-sorting the test set rows', 'Multiplying all probabilities by 2', 'Switching from ROC-AUC to accuracy'], ans: 0, exp: 'Platt scaling (logistic calibration) and Isotonic Regression map raw scores to calibrated probabilities on a separate calibration fold.' },
        { type: 'mcq', diff: 'intermediate', topic: 'Difference-in-Differences', q: 'What is the fundamental identifying assumption of Difference-in-Differences (DiD) causal estimation?', opts: ['Parallel trends: treatment and control groups would have followed parallel trajectories absent treatment', 'Both groups have identical baseline levels at t=0', 'Treatment was assigned by coin flip', 'Zero autocorrelation over time'], ans: 0, exp: 'DiD allows differing baseline levels as long as pre-treatment trends are parallel.' },
        { type: 'mcq', diff: 'intermediate', topic: 'Imbalanced Metrics', q: 'Why can ROC-AUC look misleadingly optimistic (~0.96) on a 0.2% fraud dataset even when precision at 80% recall is only 5%?', opts: ['The massive True Negative denominator keeps False Positive Rate small even when FPs far outnumber TPs', 'ROC-AUC ignores sensitivity', 'ROC-AUC only evaluates the top 10 rows', 'FPR equals 1 - Precision'], ans: 0, exp: 'FPR = FP / (FP + TN); when TN is huge, thousands of false positives barely move FPR, whereas Precision = TP/(TP+FP) exposes the false alarm rate.' },
        { type: 'mcq', diff: 'intermediate', topic: 'Feature Importance Pitfall', q: 'Why can tree split-count feature importance mislead analysts compared to Permutation Importance or TreeSHAP?', opts: ['High-cardinality continuous features get more split opportunities even when noisy', 'Split-count cannot be computed for random forests', 'Permutation importance ignores feature interactions', 'TreeSHAP only works on linear models'], ans: 0, exp: 'Impurity/split counts favor continuous or high-cardinality features; Permutation Importance and TreeSHAP measure actual predictive contribution.' },
        { type: 'mcq', diff: 'intermediate', topic: 'A/B Peeking Problem', q: 'Why does checking a standard fixed-horizon t-test p-value daily and stopping early inflate false positives above 5%?', opts: ['Repeated looks accumulate Type I error unless sequential testing (e.g., mSPRT / alpha-spending) is used', 'Sample variance becomes negative', 'Control group users switch to treatment', 'SQL AVG() rounds p-values down'], ans: 0, exp: 'Optional stopping under fixed-horizon tests can inflate false positives to 25–30%; always-valid sequential boundaries control Type I error.' },
        { type: 'mcq', diff: 'intermediate', topic: 'Monotonic Constraints', q: 'Why do regulated FinTech credit models enforce monotonic constraints on features like debt-to-income ratio in XGBoost?', opts: ['Guarantees risk score increases monotonically with higher debt burden, preventing erratic tree step reversals', 'Speeds up GPU training by 10x', 'Eliminates missing values', 'Converts classification into clustering'], ans: 0, exp: 'Monotonic constraints prevent non-intuitive decision boundaries (e.g., higher debt lowering predicted default risk) required for regulatory explainability.' },
        // 5 Technical Knowledge
        { type: 'technical', diff: 'advanced', topic: 'CUPED Variance Formula', q: 'In CUPED, Y_cuped = Y - θ(X - E[X]), what value of θ minimizes variance?', opts: ['θ = Cov(Y, X) / Var(X)', 'θ = Var(Y) / Var(X)', 'θ = 1.0 always', 'θ = E[Y] - E[X]'], ans: 0, exp: 'Setting θ = Cov(Y, X)/Var(X) reduces variance by factor (1 - ρ²), where ρ is the correlation between pre-experiment X and outcome Y.' },
        { type: 'technical', diff: 'advanced', topic: 'Sample Ratio Mismatch', q: 'An A/B test configured for a 50/50 split logs 50,420 control users and 49,110 treatment users (chi-square p < 1e-4). What does this Sample Ratio Mismatch (SRM) mean?', opts: ['A randomization or telemetry logging bug invalidated the experiment; results cannot be trusted until fixed', 'The treatment is 2.6% better', 'The test needs 2 more days of data', 'Increase α to 0.10'], ans: 0, exp: 'SRM indicates systematic traffic loss or redirect failure in one arm, introducing severe selection bias.' },
        { type: 'technical', diff: 'advanced', topic: 'Propensity Score Overlap', q: 'What does violation of the "positivity / common support" assumption mean in observational causal inference?', opts: ['Certain covariate subgroups have 0% or 100% probability of treatment, preventing valid counterfactual comparison', 'Sample size is below 1,000', 'Outcome variance is zero', 'Treatment effect is negative'], ans: 0, exp: 'If a subgroup never receives control (or treatment), causal estimation must extrapolate without empirical counterfactuals.' },
        { type: 'technical', diff: 'advanced', topic: 'T-Learner vs X-Learner', q: 'Why does the X-Learner outperform a basic T-Learner when the treatment group is much smaller than the control group?', opts: ['It imputes individual treatment effects using the larger control model and weights CATE estimators by propensity score', 'It discards 90% of control rows to balance sizes', 'It ignores covariates completely', 'It uses linear regression only'], ans: 0, exp: 'T-Learner fits separate models and suffers high variance on the small treatment arm; X-Learner shares statistical strength across arms.' },
        { type: 'technical', diff: 'advanced', topic: 'Network Interference (SUTVA)', q: 'In a ride-sharing or marketplace pricing A/B test, why does user-level randomization violate SUTVA?', opts: ['Treatment riders compete with control riders for the same limited driver supply, causing spillover bias', 'Drivers refuse to use mobile apps', 'Random number generators fail at scale', 'SQL joins duplicate rider rows'], ans: 0, exp: 'Marketplace supply constraints create interference between arms; geo-clustered or switchback randomization is required.' },
        // 5 Scenario-Based
        { type: 'scenario', diff: 'advanced', topic: 'SHAP Proxy Leakage', q: 'Your hospital readmission XGBoost model gets 0.94 AUC, and SHAP reveals `discharge_ward_code = "HOSPICE_PREP"` is the #1 predictor. How do you act?', opts: ['Remove post-decision administrative proxy features that leak the outcome and rebuild with clinical predictors', 'Celebrate and deploy immediately', 'Hide SHAP plots from clinicians', 'Increase tree depth to 15'], ans: 0, exp: 'Administrative discharge codes reflect clinical decisions already made rather than actionable early risk signals.' },
        { type: 'scenario', diff: 'advanced', topic: 'Novelty Effect in A/B Tests', q: 'A redesigned homepage button boosts clicks by +18% in Days 1–3, then decays to +0.4% (p=0.62) in Weeks 2–3. What happened?', opts: ['Short-term novelty/curiosity effect faded once users habituated to the UI change', 'Database cache expired', 'Control group crashed in Week 2', 'CUPED over-adjusted the mean'], ans: 0, exp: 'Running experiments across multiple full weekly cycles separates transient novelty spikes from durable steady-state lift.' },
        { type: 'scenario', diff: 'advanced', topic: 'Collinear SHAP Attribution', q: 'Two features (`total_spend_30d` and `avg_daily_spend_30d`) have correlation 0.99. SHAP splits their importance 50/50, making both look moderate. How should you interpret this?', opts: ['Sum their SHAP values or drop redundant collinear features before interpreting individual rank importance', 'Conclude neither spend feature matters', 'Remove both features from the model', 'Switch to k-NN'], ans: 0, exp: 'Additive SHAP distributes credit across highly correlated features; grouping or pruning redundant features restores clear attribution.' },
        { type: 'scenario', diff: 'advanced', topic: 'Guardrail Metric Breach', q: 'An e-commerce search ranking model increases Gross Merchandise Value by +2.1% (p=0.01) but increases 14-day product return rate by +4.5% (p=0.001). What is your recommendation?', opts: ['Do not ship as-is; optimize net margin after return costs or add return-risk penalization to ranking', 'Ship immediately because GMV is positive', 'Delete the return-rate metric from the dashboard', 'Run the test for 1 more hour'], ans: 0, exp: 'Guardrail metrics protect long-term net unit economics and customer trust against short-term proxy gaming.' },
        { type: 'scenario', diff: 'advanced', topic: 'Synthetic Control Use Case', q: 'A fintech launches a TV campaign in Bangalore only, making user-level randomization impossible. How do you estimate causal lift?', opts: ['Construct a Synthetic Control from weighted non-campaign cities matching Bangalore’s pre-campaign trajectory', 'Compare Bangalore post-campaign to last year without controls', 'Use K-Means clustering on user names', 'Assume 100% of signups came from TV'], ans: 0, exp: 'Synthetic Control builds a counterfactual trajectory from donor cities when only a single aggregate unit is treated.' },
        // 5 Practical Problem-Solving
        { type: 'practical', diff: 'advanced', topic: 'Difference-in-Differences Math', q: 'Treatment city conversions go from 10% (pre) to 15% (post). Control city goes from 8% (pre) to 10% (post). What is the DiD causal lift?', opts: ['+3.0 percentage points ((15% - 10%) - (10% - 8%))', '+5.0 percentage points', '+7.0 percentage points', '+2.0 percentage points'], ans: 0, exp: 'DiD = (15% - 10%) - (10% - 8%) = 5% - 2% = +3.0 percentage points.' },
        { type: 'practical', diff: 'advanced', topic: 'CUPED Variance Reduction Math', q: 'Pre-experiment metric X has correlation ρ = 0.60 with experiment outcome Y. By what percentage does CUPED reduce variance?', opts: ['36% (ρ² = 0.60² = 0.36)', '60%', '12%', '80%'], ans: 0, exp: 'Variance reduction = ρ² = 0.36 (36%), meaning 36% fewer users are needed for the exact same statistical power.' },
        { type: 'practical', diff: 'advanced', topic: 'SHAP Additive Check', q: 'Base expected value E[f(X)] = 0.20. For customer #42, SHAP values are +0.35, -0.10, and +0.15. What is the model’s output f(x_42)?', opts: ['0.60 (0.20 + 0.35 - 0.10 + 0.15)', '0.40', '0.80', '0.15'], ans: 0, exp: 'By SHAP local accuracy, f(x) = base_value + Σ φ_i = 0.20 + 0.35 - 0.10 + 0.15 = 0.60.' },
        { type: 'practical', diff: 'advanced', topic: 'Uplift Qini / Net Gain', q: 'In a test of 1,000 treated and 1,000 control users, treated conversions = 180 and control conversions = 130. What is the incremental conversions per 1,000 targeted?', opts: ['+50 incremental conversions (+5.0% uplift)', '+180 incremental conversions', '+310 incremental conversions', '+13 incremental conversions'], ans: 0, exp: 'Incremental uplift = (180/1000 - 130/1000) × 1000 = 50 incremental conversions.' },
        { type: 'practical', diff: 'advanced', topic: 'Bonferroni Alpha Adjustment', q: 'You evaluate 5 primary endpoints simultaneously and want family-wise Type I error α_FWER ≤ 0.05. What is the Bonferroni per-test threshold?', opts: ['0.01 (0.05 / 5)', '0.05', '0.25', '0.001'], ans: 0, exp: 'Bonferroni threshold = α / m = 0.05 / 5 = 0.01.' },
      ]),
    },
    {
      stageNumber: 3,
      stageCode: 'Stage 03 · Capstone Portfolio & ATS Resume',
      title: 'Capstone Portfolio & ATS Resume',
      duration: 'Weeks 8–10',
      subtitle: 'Become career-ready',
      overview:
        'Synthesize feature engineering, XGBoost/LightGBM modeling, causal uplift/experimentation, stakeholder storytelling, and an ATS-optimized Data Scientist resume.',
      activities: [
        'Build a complete end-to-end Data Science capstone (e.g., Causal Churn Uplift Engine or Multi-Echelon Demand Forecaster).',
        'Translate model metrics (AUC, MAPE, Qini) into quantified P&L / ROI business impact tables.',
        'Create an interactive executive decision dashboard + reproducible technical report.',
        'Build an ATS-optimized Data Scientist resume highlighting experimentation, SQL, ML, and business lift.',
        'Defend modeling assumptions, leakage controls, and A/B test methodology in a mock interview.',
      ],
      deliverable: 'Complete Data Scientist capstone with quantified ROI report, portfolio dashboard, and ATS resume.',
      aiTutorRole: 'AI Capstone & Career Mentor',
      aiTutorPrompt: `Act as a senior engineering project mentor, technical interviewer, and career advisor specializing in Data Scientist.
I have completed the first two learning stages. Help me demonstrate professional-level practical knowledge.
Guide me through:
1. Select a high-impact Data Science capstone project (e.g., Causal Uplift Retention Engine, Demand Forecasting with Inventory Optimization, or Fraud Risk Scoring with SHAP).
2. Define the business problem, hypotheses, and financial KPIs.
3. Identify suitable tools and technologies (Python, SQL, XGBoost/LightGBM, SHAP, DoWhy/EconML, Streamlit/FastAPI).
4. Prepare the analytical workflow and validation architecture.
5. Implement the complete project independently.
6. Perform statistical validation, sensitivity analysis, and error slicing.
7. Document the methodology, assumptions, and limitations.
8. Prepare a professional executive & technical project report.
9. Create a portfolio presentation.
10. Prepare an ATS-friendly Data Scientist resume with quantified business impact.
11. Conduct a technical Data Science case & coding mock interview.
12. Evaluate my ability to explain and defend my analytical decisions.
Evaluate my work based on statistical rigor, implementation, business translation, documentation, and presentation.
Do not mark my project complete until I provide evidence of implementation and pass the final assessment.
My target is to complete Stage 03: Capstone Portfolio & Career Readiness.`,
      passScore: 20,
      questions: makeQuestions('ds-s3', [
        // 10 MCQs
        { type: 'mcq', diff: 'advanced', topic: 'Business Metric Alignment', q: 'Why do senior Data Scientists pair offline ML metrics (ROC-AUC/RMSE) with an expected-value profit curve before executive sign-off?', opts: ['Executives allocate budget based on net rupee ROI under operational capacity constraints rather than abstract AUC points', 'ROC-AUC cannot be plotted in Python', 'Profit curves eliminate the need for validation sets', 'RMSE is undefined for regression'], ans: 0, exp: 'Mapping probability thresholds to expected revenue minus intervention cost directly guides operational policy.' },
        { type: 'mcq', diff: 'advanced', topic: 'Feature Engineering Discipline', q: 'When engineering rolling 7-day and 30-day customer activity features, what boundary rule prevents subtle temporal leakage?', opts: ['Compute aggregations strictly over `(t - window, t)` excluding the prediction timestamp `t` itself', 'Include events up to `t + 24 hours` for smoother curves', 'Compute averages across the entire dataset once', 'Sort rows randomly before `.rolling()`'], ans: 0, exp: 'Including events at or after prediction time `t` leaks future behavior into features.' },
        { type: 'mcq', diff: 'advanced', topic: 'Forecasting Uncertainty', q: 'Why should demand forecasting capstones output prediction intervals (e.g., P10/P50/P90 quantiles) instead of point forecasts alone?', opts: ['Supply-chain safety stock and capacity planning depend on tail-risk uncertainty, not just the mean', 'Quantile loss always equals zero', 'Point forecasts cannot be stored in SQL', 'P90 is always identical to P50'], ans: 0, exp: 'Pinball (quantile) loss estimates asymmetric stockout vs overstock risks directly.' },
        { type: 'mcq', diff: 'advanced', topic: 'Executive Storytelling', q: 'What structure makes a Data Science capstone report persuasive to both hiring managers and product leaders?', opts: ['Decision Summary & ROI → Hypothesis & Data Design → Baseline vs. Model Ablation → Error/Risk Limitations → Next Experiment', '50 pages of unannotated raw pandas `.head()` dumps', 'Listing library imports without stating the business problem', 'Hiding negative ablation results'], ans: 0, exp: 'Leading with the business decision and quantified lift backed by transparent validation shows senior product sense.' },
        { type: 'mcq', diff: 'advanced', topic: 'ATS Resume Impact', q: 'Which Data Scientist resume bullet is strongest for ATS and recruiter screening?', opts: ['Built causal uplift XGBoost model (EconML + SHAP) across 1.2M users, lifting net retention by +4.2% (₹1.8 Cr ARR) while cutting discount spend 28%', 'Used Python, Pandas, and Scikit-Learn to analyze customer churn data', 'Created dashboards and machine learning models for stakeholders', 'Knowledge of statistics, SQL, A/B testing, and regression'], ans: 0, exp: 'Combines specific methods (causal uplift, XGBoost, EconML, SHAP), scale (1.2M users), and quantified business lift.' },
        { type: 'mcq', diff: 'advanced', topic: 'Model Monitoring', q: 'After deploying a scoring model, which two dashboards must run continuously?', opts: ['Input feature drift / missing-rate monitors and delayed ground-truth calibration / business KPI monitors', 'Only CPU temperature graphs', 'Static training notebook screenshots', 'Git commit count per week'], ans: 0, exp: 'Data pipeline bugs show up immediately in feature null/drift monitors before delayed labels arrive.' },
        { type: 'mcq', diff: 'advanced', topic: 'Outlier Strategy', q: 'In e-commerce LTV modeling, 0.1% of wholesale buyers spend 500x the median. How should you handle them?', opts: ['Model with Tweedie/log-transformed loss or segment B2B wholesale accounts separately rather than silently deleting valid revenue', 'Delete all high-value customers from production', 'Replace their spend with 0', 'Ignore RMSE skew'], ans: 0, exp: 'Wholesale buyers represent real revenue; segmenting or using heavy-tailed loss functions preserves business accuracy.' },
        { type: 'mcq', diff: 'advanced', topic: 'Experimentation Ethics & Safety', q: 'When testing a new credit or pricing policy online, why use a ramp schedule (1% → 5% → 20% → 50%)?', opts: ['Limits financial exposure and detects edge-case bugs or guardrail violations early', 'Makes p-values smaller artificially', 'Avoids writing unit tests', 'Prevents SQL logging'], ans: 0, exp: 'Gradual traffic ramping contains blast radius while validating telemetry and guardrails.' },
        { type: 'mcq', diff: 'advanced', topic: 'Reproducible SQL + Python', q: 'How should feature extraction queries be structured in a production Data Science repository?', opts: ['Parameterized, version-controlled SQL templates tested with schema and null-rate assertions', 'Ad-hoc queries copied manually from browser history', 'Hardcoded CSV exports on a local desktop', 'Unversioned Excel formulas'], ans: 0, exp: 'Versioned SQL + automated data contracts ensure reproducible training and scoring runs.' },
        { type: 'mcq', diff: 'advanced', topic: 'Interview Case Defense', q: 'When an interviewer asks "Why not use a deep neural network for this 50,000-row tabular dataset?", what is the strongest answer?', opts: ['Gradient boosted trees (LightGBM/XGBoost) capture irregular tabular thresholds faster, train in seconds, handle missingness natively, and offer exact TreeSHAP explanations', 'Neural networks do not exist in Python', '50,000 rows cannot fit in RAM', 'Tabular data never has non-linear interactions'], ans: 0, exp: 'GBDTs remain the gold standard on medium-sized heterogeneous tabular data for accuracy, speed, and interpretability.' },
        // 5 Technical Knowledge
        { type: 'technical', diff: 'advanced', topic: 'Pinball (Quantile) Loss', q: 'For quantile q = 0.90, if actual demand y = 120 and predicted y_hat = 100 (under-prediction by 20), what is the pinball loss q × (y - y_hat)?', opts: ['18.0 (0.90 × 20)', '2.0 (0.10 × 20)', '20.0', '108.0'], ans: 0, exp: 'When y >= y_hat, pinball loss = q(y - y_hat) = 0.90 × 20 = 18.0, penalizing under-forecasting 9x more than over-forecasting.' },
        { type: 'technical', diff: 'advanced', topic: 'Population Stability Index', q: 'In credit/risk modeling, a feature PSI > 0.25 generally signals what?', opts: ['Significant population shift requiring investigation and likely model recalibration/retraining', 'Zero drift (identical distributions)', 'Perfect model calibration', 'Insufficient CPU cores'], ans: 0, exp: 'Standard industry benchmarks treat PSI < 0.10 as stable, 0.10–0.25 as moderate shift, and > 0.25 as major shift.' },
        { type: 'technical', diff: 'advanced', topic: 'Propensity Weighting (IPW)', q: 'Why do analysts trim or stabilize extreme propensity scores (e.g., p < 0.02 or p > 0.98) in Inverse Probability Weighting?', opts: ['Extreme weights 1/p explode estimator variance from a handful of near-deterministic observations', 'To force all weights to equal zero', 'To convert continuous outcomes into text', 'To eliminate cross-validation'], ans: 0, exp: 'When p = 0.001, weight 1/p = 1,000 lets one observation dominate the entire causal estimate.' },
        { type: 'technical', diff: 'advanced', topic: 'A/B Test Novelty vs Long-Term Holdout', q: 'How do mature product teams measure long-term cumulative impact of ML ranking launches over 3–6 months?', opts: ['Maintain a persistent 2–5% long-term holdout group', 'Re-run a 1-day test every Tuesday', 'Extrapolate Day-1 lift linearly for 5 years', 'Turn off all logging after launch'], ans: 0, exp: 'A persistent small holdout measures true cumulative retention/LTV effects net of novelty and ecosystem adaptation.' },
        { type: 'technical', diff: 'advanced', topic: 'Data Contracts', q: 'What is the role of a data contract between upstream software engineers and Data Scientists?', opts: ['Enforces strict schema, type, enum, and nullability guarantees so upstream app changes do not silently break ML pipelines', 'Restricts Data Scientists from reading SQL tables', 'Replaces unit tests in frontend code', 'Compresses JSON logs'], ans: 0, exp: 'Data contracts catch breaking column renames or unit changes at ingestion time.' },
        // 5 Scenario-Based
        { type: 'scenario', diff: 'advanced', topic: 'Capacity-Constrained Targeting', q: 'Your call-center retention team can only call 5,000 customers/week out of 200,000 active users. How should you rank users for calls?', opts: ['Rank by predicted incremental uplift × customer LTV (CATE × LTV) rather than raw churn probability', 'Call the 5,000 users with lowest LTV', 'Call users with 99.9% churn probability who will leave anyway', 'Pick 5,000 users alphabetically'], ans: 0, exp: 'Under strict call capacity, maximizing expected saved LTV per call requires ranking by incremental save lift × LTV.' },
        { type: 'scenario', diff: 'advanced', topic: 'Seasonality Confounding', q: 'Your retail demand model trained on Jan–Oct severely under-predicts November Diwali/festive sales. How do you fix this cleanly?', opts: ['Incorporate multi-year holiday calendar indicators, pre/post festive lag features, and year-over-year Fourier/seasonal terms', 'Delete November from the evaluation report', 'Multiply all predictions by 5 year-round', 'Switch from LightGBM to K-Means'], ans: 0, exp: 'Explicit holiday proximity features and multi-year seasonal training cycles capture recurring festive demand surges.' },
        { type: 'scenario', diff: 'advanced', topic: 'Cold-Start Users', q: 'New users with 0 historical orders receive noisy predictions from behavioral lag features. What modeling strategy resolves this?', opts: ['Build a dedicated cold-start feature set (acquisition channel, device, geo, onboarding intent) or two-tier fallback model', 'Fill all missing lags with -999999 in linear regression', 'Block new users from the product', 'Duplicate existing users'], ans: 0, exp: 'Explicit cold-start fallback features prevent behavioral lag nulls from degrading onboarding recommendations.' },
        { type: 'scenario', diff: 'advanced', topic: 'Stakeholder Skepticism', q: 'A regional sales director distrusts your ML lead-scoring model because it ranks a smaller account above a large legacy account. How do you build trust?', opts: ['Show per-account SHAP waterfall drivers alongside historical conversion rates for similar fast-growing signals', 'Tell the director to ignore the model', 'Manually hardcode the legacy account to #1', 'Hide feature names'], ans: 0, exp: 'Instance-level SHAP waterfall charts explain exact drivers transparently and uncover actionable buying signals.' },
        { type: 'scenario', diff: 'advanced', topic: 'Offline-Online Discrepancy', q: 'Your recommender achieves +8% offline NDCG lift, but online A/B CTR drops -1.5%. What is the most common cause?', opts: ['Popularity/exposure bias in offline logged data where old model’s presentation bias skewed evaluation', 'Python version mismatch', 'Too many comments in SQL', 'Monitor refresh rate'], ans: 0, exp: 'Offline logs only record clicks on items the previous policy showed; Inverse Propensity Scoring (IPS) or exploration data reduces exposure bias.' },
        // 5 Practical Problem-Solving
        { type: 'practical', diff: 'advanced', topic: 'Campaign ROI Optimization', q: 'Targeting top 10,000 persuadable users yields +600 incremental conversions worth ₹2,000 each, at ₹80 campaign cost per user. What is net profit and ROI?', opts: ['Net profit = ₹4,00,000 (₹12L revenue - ₹8L cost); ROI = 50%', 'Net profit = ₹12,00,000; ROI = 150%', 'Net profit = -₹2,00,000; ROI = -25%', 'Net profit = ₹40,000; ROI = 5%'], ans: 0, exp: 'Incremental revenue = 600 × ₹2,000 = ₹12,00,000; Cost = 10,000 × ₹80 = ₹8,00,000; Net profit = ₹4,00,000 (50% ROI).' },
        { type: 'practical', diff: 'advanced', topic: 'MAPE Calculation', q: 'Actual daily orders are [100, 200, 250] and forecasts are [110, 180, 250]. What is the Mean Absolute Percentage Error (MAPE)?', opts: ['6.67% ((10% + 10% + 0%) / 3)', '10.00%', '3.33%', '20.00%'], ans: 0, exp: 'APEs = |100-110|/100 = 10%, |200-180|/200 = 10%, |250-250|/250 = 0%; Mean = 20% / 3 = 6.67%.' },
        { type: 'practical', diff: 'advanced', topic: 'Top-Decile Lift', q: 'Overall baseline churn rate is 10%. In the top 10% highest-risk scored decile, actual churn rate is 42%. What is the Top-Decile Lift?', opts: ['4.2x (42% / 10%)', '3.2x', '0.42x', '10.0x'], ans: 0, exp: 'Lift = Decile response rate / Baseline population rate = 42% / 10% = 4.2x.' },
        { type: 'practical', diff: 'advanced', topic: 'Sample Size Scaling', q: 'Detecting a 4% relative lift requires 10,000 users per arm. Approximately how many users per arm are needed to detect a 2% relative lift (half the MDE)?', opts: ['~40,000 users per arm (4x sample size since n ∝ 1 / MDE²)', '~20,000 users per arm', '~5,000 users per arm', '~100,000 users per arm'], ans: 0, exp: 'Required sample size scales inversely with the square of MDE: (4% / 2%)² = 4 × 10,000 = 40,000 per arm.' },
        { type: 'practical', diff: 'advanced', topic: 'Weighted F1 Calculation', q: 'Class 0 (800 samples) has F1 = 0.90; Class 1 (200 samples) has F1 = 0.50. What is the support-weighted F1 score?', opts: ['0.82 (0.8×0.90 + 0.2×0.50)', '0.70', '0.85', '0.60'], ans: 0, exp: 'Weighted F1 = (800/1000)×0.90 + (200/1000)×0.50 = 0.72 + 0.10 = 0.82.' },
      ]),
    },
  ],
};
