// src/data/defaultProblems.ts
import { Problem } from '../types';

export const DEFAULT_PROBLEMS: Problem[] = [
  {
    id: 1,
    title: "Fibonacci Optimizer",
    description: "Implement an efficient function to calculate the nth Fibonacci number. Your solution should handle large inputs (n up to 10^6) efficiently using either matrix exponentiation or dynamic programming with space optimization.",
    difficulty: "Easy",
    reward: "0.5",
    constraints: [
      "Time complexity: O(log n) or O(n)",
      "Space complexity: O(1)",
      "Input: 0 ≤ n ≤ 1,000,000",
      "Output: Fibonacci(n) % 1,000,000,007"
    ],
    examples: [
      { input: "n = 0", output: "0" },
      { input: "n = 1", output: "1" },
      { input: "n = 10", output: "55" },
      { input: "n = 100", output: "687995182" }
    ],
    initialCode: `function fibonacci(n) {
    // Your code here
    // Handle edge cases
    if (n <= 1) return n;
    
    // Implement efficient solution
    let prev = 0, curr = 1;
    for (let i = 2; i <= n; i++) {
        let next = (prev + curr) % 1000000007;
        prev = curr;
        curr = next;
    }
    return curr;
}`
  },
  {
    id: 2,
    title: "Merkle Tree Validator",
    description: "Build a binary Merkle tree from a list of transactions and verify if a given transaction exists in the tree. The Merkle root should be computed using SHA-256 hashing.",
    difficulty: "Medium",
    reward: "1.2",
    constraints: [
      "Number of transactions: power of 2 between 2 and 1024",
      "Use SHA-256 for hashing",
      "Verify proof path length: log2(n)",
      "Handle duplicate transactions gracefully"
    ],
    examples: [
      { input: "transactions = ['a','b','c','d'], prove 'b'", output: "true" },
      { input: "transactions = ['x','y'], prove 'z'", output: "false" }
    ],
    initialCode: `class MerkleTree {
    constructor(transactions) {
        this.transactions = transactions;
        this.tree = this.buildTree(transactions);
    }
    
    buildTree(transactions) {
        // Build the Merkle tree
        // Return the root hash
    }
    
    getProof(transaction) {
        // Generate proof path for transaction
    }
    
    verifyProof(transaction, proof) {
        // Verify transaction exists using proof
    }
}`
  },
  {
    id: 3,
    title: "Zero-Knowledge Proof Verifier",
    description: "Implement a simple zk-SNARK verifier for a quadratic equation. Given a proof, verify that the prover knows a solution to x² + ax + b = 0 without revealing x.",
    difficulty: "Hard",
    reward: "3.0",
    constraints: [
      "Use elliptic curve pairing",
      "Proof size < 200 bytes",
      "Verification time < 100ms",
      "100% soundness for valid proofs"
    ],
    examples: [
      { input: "Equation: x² - 5x + 6 = 0, proof for x=2", output: "Verified" },
      { input: "Invalid proof for x=3", output: "Rejected" }
    ],
    initialCode: `class ZKVerifier {
    constructor(a, b) {
        this.a = a;
        this.b = b;
    }
    
    verify(proof) {
        // Implement verification logic
        // Check if proof satisfies equation
        return true || false;
    }
}`
  },
  {
    id: 4,
    title: "Smart Contract Auditor",
    description: "Create a static analyzer that detects common vulnerabilities in Solidity smart contracts: reentrancy, integer overflow, and front-running risks.",
    difficulty: "Hard",
    reward: "2.5",
    constraints: [
      "Detect at least 5 vulnerability patterns",
      "Provide severity scores (1-10)",
      "Suggest fixes for each finding",
      "Analyze contracts up to 1000 lines"
    ],
    examples: [
      { input: "withdraw() without mutex", output: "Critical: Reentrancy detected" },
      { input: "uint8 overflow in loop", output: "High: Integer overflow risk" }
    ],
    initialCode: `class SolididtyAuditor {
    analyze(contractCode) {
        const findings = [];
        // Implement vulnerability detection
        return findings;
    }
    
    suggestFix(vulnerability) {
        // Return remediation steps
    }
}`
  },
  {
    id: 5,
    title: "MEV Bot Simulator",
    description: "Build a MEV (Miner Extractable Value) bot simulator that identifies profitable arbitrage opportunities across Uniswap V2 pools. Calculate optimal trade amounts considering gas costs.",
    difficulty: "Advanced",
    reward: "4.0",
    constraints: [
      "Support 2-3 pool arbitrage",
      "Account for 0.3% swap fees",
      "Include gas cost calculation",
      "Find trades > 0.1% profit"
    ],
    examples: [
      { input: "ETH/USDC: 3000, ETH/DAI: 3010", output: "Arbitrage profit: 0.15%" },
      { input: "No profitable routes", output: "No opportunities found" }
    ],
    initialCode: `class MEVSimulator {
    constructor(pools) {
        this.pools = pools;
    }
    
    findArbitrage() {
        // Find profitable routes
        // Calculate optimal amounts
        return opportunities;
    }
}`
  },
  {
    id: 6,
    title: "ECDSA Signature Recovery",
    description: "Recover the Ethereum address from an ECDSA signature and message hash. Implement the public key recovery algorithm from scratch without using web3 libraries.",
    difficulty: "Advanced",
    reward: "1.8",
    constraints: [
      "Use secp256k1 curve",
      "Handle both recovery IDs (27, 28)",
      "Validate signature malleability",
      "Return checksummed address"
    ],
    examples: [
      { input: "Signed 'Hello World'", output: "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb0" },
      { input: "Invalid signature", output: "null" }
    ],
    initialCode: `class SignatureRecovery {
    recoverSigner(messageHash, signature, recoveryId) {
        // Implement ECDSA recovery
        // Return Ethereum address
    }
    
    isValidSignature(messageHash, signature, address) {
        // Verify signature belongs to address
    }
}`
  },
  {
    id: 7,
    title: "P2P Network Simulator",
    description: "Simulate a peer-to-peer network with gossip protocol. Implement message propagation, peer discovery, and Byzantine fault tolerance.",
    difficulty: "Medium",
    reward: "1.5",
    constraints: [
      "Support up to 1000 nodes",
      "Max 6 hops to propagate",
      "Handle 30% malicious nodes",
      "Maintain 99% delivery rate"
    ],
    examples: [
      { input: "Send message from node 1", output: "Delivered to 95% nodes" },
      { input: "Malicious node detected", output: "Peer blacklisted" }
    ],
    initialCode: `class P2PSimulator {
    constructor(nodeCount, maliciousPercentage) {
        this.nodes = this.initializeNodes(nodeCount, maliciousPercentage);
    }
    
    propagateMessage(sender, message) {
        // Implement gossip protocol
        return deliveryStats;
    }
}`
  },
  {
    id: 8,
    title: "Gas Optimizer",
    description: "Optimize Solidity code to reduce gas costs. Analyze storage patterns, loop efficiency, and suggest cheaper alternatives using Yul assembly where appropriate.",
    difficulty: "Intermediate",
    reward: "0.8",
    constraints: [
      "Reduce gas by min 30%",
      "Maintain exact functionality",
      "No storage slot waste",
      "Optimize calldata usage"
    ],
    examples: [
      { input: "Unoptimized contract", output: "Gas saved: 45%" },
      { input: "Storage optimization", output: "Pack variables into slots" }
    ],
    initialCode: `contract GasOptimizer {
    function optimize(contractCode) {
        // Analyze and suggest optimizations
        return optimizedCode;
    }
}`
  },
  {
    id: 9,
    title: "Cross-Chain Bridge",
    description: "Implement a lightweight cross-chain message passing protocol. Support message verification through merkle proofs and handle chain reorganizations.",
    difficulty: "Expert",
    reward: "5.0",
    constraints: [
      "Support 3 EVM chains",
      "Finality time < 10 min",
      "Security against 51% attacks",
      "Maximum 0.1% slippage"
    ],
    examples: [
      { input: "Send 10 ETH to Polygon", output: "Bridge tx: 0x123..." },
      { input: "Chain reorg detected", output: "Rollback message" }
    ],
    initialCode: `class CrossChainBridge {
    constructor(chains) {
        this.chains = chains;
        this.merkleRoots = new Map();
    }
    
    sendMessage(targetChain, message) {
        // Implement cross-chain messaging
    }
}`
  }
];

export const getProblemsByDifficulty = (difficulty: string) => {
  return DEFAULT_PROBLEMS.filter(p => p.difficulty.toLowerCase() === difficulty.toLowerCase());
};

export const getProblemById = (id: number) => {
  return DEFAULT_PROBLEMS.find(p => p.id === id);
};