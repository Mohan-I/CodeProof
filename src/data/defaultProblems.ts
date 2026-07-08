// src/data/defaultProblems.ts
import { Problem } from '../types';

export const DEFAULT_PROBLEMS: Problem[] = [
  {
    "id": 1,
    "title": "Sliding Window Maximum",
    "description": "You are given an array of integers nums, there is a sliding window of size k which is moving from the very left of the array to the very right. You can only see the k numbers in the window. Each time the sliding window moves right by one position. Return the max sliding window.",
    "difficulty": "Medium",
    "reward": "0.8",
    "constraints": [
      "Time complexity: O(n) using a Monotonic Deque",
      "Space complexity: O(k) for the window storage",
      "1 ≤ nums.length ≤ 10^5",
      "-10^4 ≤ nums[i] ≤ 10^4",
      "1 ≤ k ≤ nums.length"
    ],
    "examples": [
      { "input": "nums = [1,3,-1,-3,5,3,6,7], k = 3", "output": "[3,3,5,5,6,7]" },
      { "input": "nums = [1], k = 1", "output": "[1]" },
      { "input": "nums = [9,11,8,5,7,10], k = 3", "output": "[11,11,8,10]" },
      { "input": "nums = [4,-2], k = 2", "output": "[4]" },
      { "input": "nums = [7,7,7,7], k = 2", "output": "[7,7,7]" }
    ],
    "initialCode": {
      "javascript": `function maxSlidingWindow(nums, k) {\n    // Your code here\n    if (nums.length === 0 || k === 0) return [];\n    if (k === 1) return nums;\n    \n    const result = [];\n    const deque = [];\n    \n    for (let i = 0; i < nums.length; i++) {\n        while (deque.length > 0 && deque[deque.length - 1] < nums[i]) {\n            deque.pop();\n        }\n        deque.push(nums[i]);\n        \n        if (i >= k - 1) {\n            result.push(deque[0]);\n            if (deque[0] === nums[i - k + 1]) {\n                deque.shift();\n            }\n        }\n    }\n    \n    return result;\n}`,

      "typescript": `function maxSlidingWindow(nums: number[], k: number): number[] {\n    if (nums.length === 0 || k === 0) return [];\n    if (k === 1) return nums;\n    \n    const result: number[] = [];\n    const deque: number[] = [];\n    \n    for (let i = 0; i < nums.length; i++) {\n        while (deque.length > 0 && deque[deque.length - 1] < nums[i]) {\n            deque.pop();\n        }\n        deque.push(nums[i]);\n        \n        if (i >= k - 1) {\n            result.push(deque[0]);\n            if (deque[0] === nums[i - k + 1]) {\n                deque.shift();\n            }\n        }\n    }\n    \n    return result;\n}`,

      "python": `def maxSlidingWindow(nums, k):\n    if not nums or k == 0:\n        return []\n    if k == 1:\n        return nums\n    \n    from collections import deque\n    result = []\n    dq = deque()\n    \n    for i, num in enumerate(nums):\n        while dq and dq[0] <= i - k:\n            dq.popleft()\n        \n        while dq and nums[dq[-1]] < num:\n            dq.pop()\n        \n        dq.append(i)\n        \n        if i >= k - 1:\n            result.append(nums[dq[0]])\n    \n    return result`,

      "java": `import java.util.*;\n\npublic class Solution {\n    public int[] maxSlidingWindow(int[] nums, int k) {\n        if (nums.length == 0 || k == 0) return new int[0];\n        if (k == 1) return nums;\n        \n        int[] result = new int[nums.length - k + 1];\n        Deque<Integer> deque = new ArrayDeque<>();\n        \n        for (int i = 0; i < nums.length; i++) {\n            while (!deque.isEmpty() && deque.peekLast() < nums[i]) {\n                deque.pollLast();\n            }\n            deque.offerLast(nums[i]);\n            \n            if (i >= k - 1) {\n                result[i - k + 1] = deque.peekFirst();\n                if (deque.peekFirst() == nums[i - k + 1]) {\n                    deque.pollFirst();\n                }\n            }\n        }\n        \n        return result;\n    }\n}`,

      "cpp": `#include <vector>\n#include <deque>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> maxSlidingWindow(vector<int>& nums, int k) {\n        if (nums.empty() || k == 0) return {};\n        if (k == 1) return nums;\n        \n        vector<int> result;\n        deque<int> dq;\n        \n        for (int i = 0; i < nums.size(); i++) {\n            while (!dq.empty() && dq.back() < nums[i]) {\n                dq.pop_back();\n            }\n            dq.push_back(nums[i]);\n            \n            if (i >= k - 1) {\n                result.push_back(dq.front());\n                if (dq.front() == nums[i - k + 1]) {\n                    dq.pop_front();\n                }\n            }\n        }\n        \n        return result;\n    }\n};`,

      "c": `#include <stdio.h>\n#include <stdlib.h>\n\nint* maxSlidingWindow(int* nums, int numsSize, int k, int* returnSize) {\n    if (numsSize == 0 || k == 0) {\n        *returnSize = 0;\n        return NULL;\n    }\n    if (k == 1) {\n        int* result = (int*)malloc(numsSize * sizeof(int));\n        for (int i = 0; i < numsSize; i++) {\n            result[i] = nums[i];\n        }\n        *returnSize = numsSize;\n        return result;\n    }\n    \n    int* result = (int*)malloc((numsSize - k + 1) * sizeof(int));\n    int* deque = (int*)malloc(numsSize * sizeof(int));\n    int front = 0, back = 0;\n    int resultIdx = 0;\n    \n    for (int i = 0; i < numsSize; i++) {\n        while (front < back && nums[deque[back - 1]] <= nums[i]) {\n            back--;\n        }\n        deque[back++] = i;\n        \n        if (front < back && deque[front] <= i - k) {\n            front++;\n        }\n        \n        if (i >= k - 1) {\n            result[resultIdx++] = nums[deque[front]];\n        }\n    }\n    \n    *returnSize = resultIdx;\n    free(deque);\n    return result;\n}`,

      "go": `package main\n\nfunc maxSlidingWindow(nums []int, k int) []int {\n    if len(nums) == 0 || k == 0 {\n        return []int{}\n    }\n    if k == 1 {\n        return nums\n    }\n    \n    result := make([]int, len(nums)-k+1)\n    deque := make([]int, 0)\n    \n    for i := 0; i < len(nums); i++ {\n        for len(deque) > 0 && deque[len(deque)-1] < nums[i] {\n            deque = deque[:len(deque)-1]\n        }\n        deque = append(deque, nums[i])\n        \n        if i >= k-1 {\n            result[i-k+1] = deque[0]\n            if deque[0] == nums[i-k+1] {\n                deque = deque[1:]\n            }\n        }\n    }\n    \n    return result\n}`
    }
  },
  {
    "id": 2,
    "title": "LRU Cache Client",
    "description": "Design a data structure that follows the constraints of a Least Recently Used (LRU) cache. Implement the LRUCache class with a fixed capacity, optimizing both get and put operations to run in constant time.",
    "difficulty": "Hard",
    "reward": "1.5",
    "constraints": [
      "Time complexity: O(1) for both get and put operations",
      "Space complexity: O(capacity)",
      "1 ≤ capacity ≤ 3000",
      "0 ≤ key ≤ 10^4",
      "0 ≤ value ≤ 10^5"
    ],
    "examples": [
      {
        "input": "operations = ['LRUCache', 'put', 'put', 'get', 'put', 'get', 'put', 'get', 'get', 'get'], inputs = [[2], [1, 1], [2, 2], [1], [3, 3], [2], [4, 4], [1], [3], [4]]",
        "output": "[null, null, null, 1, null, -1, null, -1, 3, 4]"
      },
      {
        "input": "operations = ['LRUCache', 'put', 'get'], inputs = [[1], [2, 1], [2]]",
        "output": "[null, null, 1]"
      },
      {
        "input": "operations = ['LRUCache', 'put', 'put', 'get'], inputs = [[1], [2, 1], [2, 2], [2]]",
        "output": "[null, null, null, 2]"
      }
    ],
    "initialCode": {
      "javascript": "class LRUCache {\n    constructor(capacity) {\n        this.capacity = capacity;\n    }\n    \n    get(key) {\n        // Return the value of the key if it exists, otherwise return -1\n        return -1;\n    }\n    \n    put(key, value) {\n        // Insert or update the key-value pair\n    }\n}",
      "typescript": "class LRUCache {\n    private capacity: number;\n\n    constructor(capacity: number) {\n        this.capacity = capacity;\n    }\n    \n    get(key: number): number {\n        return -1;\n    }\n    \n    put(key: number, value: number): void {\n        // Implement put functionality\n    }\n}",
      "python": "class LRUCache:\n    def __init__(self, capacity: int):\n        self.capacity = capacity\n\n    def get(self, key: int) -> int:\n        return -1\n\n    def put(self, key: int, value: int) -> None:\n        pass",
      "java": "import java.util.*;\n\npublic class LRUCache {\n    private int capacity;\n\n    public LRUCache(int capacity) {\n        this.capacity = capacity;\n    }\n    \n    public int get(int key) {\n        return -1;\n    }\n    \n    public void put(int key, int value) {\n        // Implement put functionality\n    }\n}",
      "cpp": "#include <unordered_map>\nusing namespace std;\n\nclass LRUCache {\nprivate:\n    int capacity;\n\npublic:\n    LRUCache(int capacity) {\n        this.capacity = capacity;\n    }\n    \n    int get(int key) {\n        return -1;\n    }\n    \n    void put(int key, int value) {\n        // Implement put functionality\n    }\n};",
      "c": "#include <stdlib.h>\n\ntypedef struct {\n    int capacity;\n} LRUCache;\n\nLRUCache* lRUCacheCreate(int capacity) {\n    LRUCache* obj = (LRUCache*)malloc(sizeof(LRUCache));\n    obj->capacity = capacity;\n    return obj;\n}\n\nint lRUCacheGet(LRUCache* obj, int key) {\n    return -1;\n}\n\nvoid lRUCachePut(LRUCache* obj, int key, int value) {\n    // Implement put functionality\n}\n\nvoid lRUCacheFree(LRUCache* obj) {\n    free(obj);\n}",
      "go": "package main\n\ntype LRUCache struct {\n    capacity int\n}\n\nfunc Constructor(capacity int) LRUCache {\n    return LRUCache{capacity: capacity}\n}\n\nfunc (this *LRUCache) Get(key int) int {\n    return -1\n}\n\nfunc (this *LRUCache) Put(key int, value int)  {\n    // Implement put functionality\n}"
    }
  },
  {
    "id": 3,
    "title": "Zero-Knowledge Proof Verifier",
    "description": "Implement a simple zk-SNARK verifier for a quadratic equation. Given a proof, verify that the prover knows a solution to x² + ax + b = 0 without revealing x.",
    "difficulty": "Hard",
    "reward": "3.0",
    "constraints": [
      "Use elliptic curve pairing",
      "Proof size < 200 bytes",
      "Verification time < 100ms",
      "100% soundness for valid proofs"
    ],
    "examples": [
      { "input": "Equation: x² - 5x + 6 = 0, proof for x=2", "output": "Verified" },
      { "input": "Invalid proof for x=3", "output": "Rejected" }
    ],
    "initialCode": {
      "javascript": "class ZKVerifier {\n    constructor(a, b) {\n        this.a = a;\n        this.b = b;\n    }\n    \n    verify(proof) {\n        // Verify that the proof satisfies the equation configuration\n        return false;\n    }\n}",
      "typescript": "class ZKVerifier {\n    private a: number;\n    private b: number;\n\n    constructor(a: number, b: number) {\n        this.a = a;\n        this.b = b;\n    }\n    \n    public verify(proof: string): boolean {\n        return false;\n    }\n}",
      "python": "class ZKVerifier:\n    def __init__(self, a: int, b: int):\n        self.a = a\n        self.b = b\n        \n    def verify(self, proof: str) -> bool:\n        return False",
      "java": "public class ZKVerifier {\n    private int a;\n    private int b;\n\n    public ZKVerifier(int a, int b) {\n        this.a = a;\n        this.b = b;\n    }\n    \n    public boolean verify(String proof) {\n        return false;\n    }\n}",
      "cpp": "#include <string>\n\nclass ZKVerifier {\nprivate:\n    int a;\n    int b;\n\npublic:\n    ZKVerifier(int a, int b) : a(a), b(b) {}\n    \n    bool verify(const std::string& proof) {\n        return false;\n    }\n};",
      "c": "#include <stdbool>\n\ntypedef struct {\n    int a;\n    int b;\n} ZKVerifier;\n\nbool verifyZKProof(ZKVerifier* verifier, const char* proof) {\n    return false;\n}",
      "go": "package main\n\ntype ZKVerifier struct {\n    A int\n    B int\n}\n\nfunc NewZKVerifier(a int, b int) *ZKVerifier {\n    return &ZKVerifier{A: a, B: b}\n}\n\nfunc (zk *ZKVerifier) Verify(proof string) bool {\n    return false\n}"
    }
  },
  {
    "id": 4,
    "title": "Smart Contract Auditor",
    "description": "Create a static analyzer that detects common vulnerabilities in Solidity smart contracts: reentrancy, integer overflow, and front-running risks.",
    "difficulty": "Hard",
    "reward": "2.5",
    "constraints": [
      "Detect at least 5 vulnerability patterns",
      "Provide severity scores (1-10)",
      "Suggest fixes for each finding",
      "Analyze contracts up to 1000 lines"
    ],
    "examples": [
      { "input": "withdraw() without mutex", "output": "Critical: Reentrancy detected" },
      { "input": "uint8 overflow in loop", "output": "High: Integer overflow risk" }
    ],
    "initialCode": {
      "javascript": "class SolidityAuditor {\n    analyze(contractCode) {\n        const findings = [];\n        // Scan for reentrancy, overflow risks, and visibility modifiers\n        return findings;\n    }\n    \n    suggestFix(vulnerabilityType) {\n        return \"\";\n    }\n}",
      "typescript": "interface AuditFinding {\n    vulnerability: string;\n    severity: number;\n    line: number;\n}\n\nclass SolidityAuditor {\n    public analyze(contractCode: string): AuditFinding[] {\n        return [];\n    }\n    \n    public suggestFix(vulnerabilityType: string): string {\n        return \"\";\n    }\n}",
      "python": "class SolidityAuditor:\n    def analyze(self, contract_code: str) -> list[dict]:\n        # Returns list of findings dicts containing: 'vulnerability', 'severity', 'line'\n        return []\n        \n    def suggest_fix(self, vulnerability_type: str) -> str:\n        return \"\"",
      "java": "import java.util.*;\n\npublic class SolidityAuditor {\n    public static class Finding {\n        public String vulnerability;\n        public int severity;\n        public int line;\n    }\n\n    public List<Finding> analyze(String contractCode) {\n        return new ArrayList<>();\n    }\n    \n    public String suggestFix(String vulnerabilityType) {\n        return \"\";\n    }\n}",
      "cpp": "#include <string>\n#include <vector>\n\nstruct AuditFinding {\n    std::string vulnerability;\n    int severity;\n    int line;\n};\n\nclass SolidityAuditor {\npublic:\n    std::vector<AuditFinding> analyze(const std::string& contractCode) {\n        return {};\n    }\n    \n    std::string suggestFix(const std::string& vulnerabilityType) {\n        return \"\";\n    }\n};",
      "c": "#include <stdlib.h>\n\ntypedef struct {\n    char vulnerability[128];\n    int severity;\n    int line;\n} AuditFinding;\n\nAuditFinding* analyzeContract(const char* contractCode, int* findingCount) {\n    *findingCount = 0;\n    return NULL;\n}",
      "go": "package main\n\ntype AuditFinding struct {\n    Vulnerability string\n    Severity      int\n    Line          int\n}\n\ntype SolidityAuditor struct{}\n\nfunc (sa *SolidityAuditor) Analyze(contractCode string) []AuditFinding {\n    return []AuditFinding{}\n}\n\nfunc (sa *SolidityAuditor) SuggestFix(vulnerabilityType string) string {\n    return \"\"\n}"
    }
  },
  {
    "id": 5,
    "title": "MEV Bot Simulator",
    "description": "Build a MEV (Miner Extractable Value) bot simulator that identifies profitable arbitrage opportunities across Uniswap V2 pools. Calculate optimal trade amounts considering gas costs.",
    "difficulty": "Advanced",
    "reward": "4.0",
    "constraints": [
      "Support 2-3 pool arbitrage",
      "Account for 0.3% swap fees",
      "Include gas cost calculation",
      "Find trades > 0.1% profit"
    ],
    "examples": [
      { "input": "ETH/USDC: 3000, ETH/DAI: 3010", "output": "Arbitrage profit: 0.15%" },
      { "input": "No profitable routes", "output": "No opportunities found" }
    ],
    "initialCode": {
      "javascript": "class MEVSimulator {\n    constructor(pools) {\n        this.pools = pools;\n    }\n    \n    findArbitrage(gasPriceGwei) {\n        // Calculate cross-pool structural arbitrage metrics\n        return [];\n    }\n}",
      "typescript": "interface PoolData {\n    tokenA: string;\n    tokenB: string;\n    reserveA: number;\n    reserveB: number;\n}\n\nclass MEVSimulator {\n    private pools: PoolData[];\n\n    constructor(pools: PoolData[]) {\n        this.pools = pools;\n    }\n    \n    public findArbitrage(gasPriceGwei: number): string[] {\n        return [];\n    }\n}",
      "python": "class MEVSimulator:\n    def __init__(self, pools: list[dict]):\n        self.pools = pools\n        \n    def find_arbitrage(self, gas_price_gwei: float) -> list:\n        return []",
      "java": "import java.util.*;\n\npublic class MEVSimulator {\n    private List<Map<String, Object>> pools;\n\n    public MEVSimulator(List<Map<String, Object>> pools) {\n        this.pools = pools;\n    }\n    \n    public List<String> findArbitrage(double gasPriceGwei) {\n        return new ArrayList<>();\n    }\n}",
      "cpp": "#include <vector>\n#include <string>\n#include <map>\n#include <any>\n\nclass MEVSimulator {\nprivate:\n    std::vector<std::map<std::string, std::string>> pools;\n\npublic:\n    MEVSimulator(std::vector<std::map<std::string, std::string>> pools) : pools(pools) {}\n    \n    std::vector<std::string> findArbitrage(double gasPriceGwei) {\n        return {};\n    }\n};",
      "c": "#include <stdlib.h>\n\ntypedef struct {\n    char tokenA[32];\n    char tokenB[32];\n    double reserveA;\n    double reserveB;\n} Pool;\n\nchar** findArbitrageOpportunities(Pool* pools, int poolCount, double gasPriceGwei, int* opportunityCount) {\n    *opportunityCount = 0;\n    return NULL;\n}",
      "go": "package main\n\ntype Pool struct {\n    TokenA   string\n    TokenB   string\n    ReserveA float64\n    ReserveB float64\n}\n\ntype MEVSimulator struct {\n    Pools []Pool\n}\n\nfunc NewMEVSimulator(pools []Pool) *MEVSimulator {\n    return &MEVSimulator{Pools: pools}\n}\n\nfunc (m *MEVSimulator) FindArbitrage(gasPriceGwei float64) []string {\n    return []string{}\n}"
    }
  },
  {
    "id": 6,
    "title": "ECDSA Signature Recovery",
    "description": "Recover the Ethereum address from an ECDSA signature and message hash. Implement the public key recovery algorithm from scratch without using web3 libraries.",
    "difficulty": "Advanced",
    "reward": "1.8",
    "constraints": [
      "Use secp256k1 curve",
      "Handle both recovery IDs (27, 28)",
      "Validate signature malleability",
      "Return checksummed address"
    ],
    "examples": [
      { "input": "Signed 'Hello World'", "output": "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb0" },
      { "input": "Invalid signature", "output": "null" }
    ],
    "initialCode": {
      "javascript": "class SignatureRecovery {\n    recoverSigner(messageHash, signature, recoveryId) {\n        // Implement ECDSA recovery from scratch\n        return \"\";\n    }\n    \n    isValidSignature(messageHash, signature, address) {\n        // Verify signature belongs to address\n        return false;\n    }\n}",
      "typescript": "class SignatureRecovery {\n    public recoverSigner(messageHash: string, signature: string, recoveryId: number): string | null {\n        // Implement ECDSA recovery\n        return null;\n    }\n    \n    public isValidSignature(messageHash: string, signature: string, address: string): boolean {\n        return false;\n    }\n}",
      "python": "class SignatureRecovery:\n    def recover_signer(self, message_hash: str, signature: str, recovery_id: int) -> str:\n        # Implement ECDSA recovery\n        return \"\"\n        \n    def is_valid_signature(self, message_hash: str, signature: str, address: str) -> bool:\n        return False",
      "java": "public class SignatureRecovery {\n    public String recoverSigner(String messageHash, String signature, int recoveryId) {\n        // Implement ECDSA recovery\n        return \"\";\n    }\n    \n    public boolean isValidSignature(String messageHash, String signature, String address) {\n        return false;\n    }\n}",
      "cpp": "#include <string>\n\nclass SignatureRecovery {\npublic:\n    std::string recoverSigner(const std::string& messageHash, const std::string& signature, int recoveryId) {\n        // Implement ECDSA recovery\n        return \"\";\n    }\n    \n    bool isValidSignature(const std::string& messageHash, const std::string& signature, const std::string& address) {\n        return false;\n    }\n};",
      "c": "#include <stdbool>\n\nchar* recoverSigner(const char* messageHash, const char* signature, int recoveryId) {\n    // Allocate and return hex string representing address\n    return NULL;\n}\n\nbool isValidSignature(const char* messageHash, const char* signature, const char* address) {\n    return false;\n}",
      "go": "package main\n\ntype SignatureRecovery struct{}\n\nfunc (sr *SignatureRecovery) RecoverSigner(messageHash string, signature string, recoveryId int) string {\n    return \"\"\n}\n\nfunc (sr *SignatureRecovery) IsValidSignature(messageHash string, signature string, address string) bool {\n    return false;\n}"
    }
  },
  {
    "id": 7,
    "title": "P2P Network Simulator",
    "description": "Simulate a peer-to-peer network with gossip protocol. Implement message propagation, peer discovery, and Byzantine fault tolerance.",
    "difficulty": "Medium",
    "reward": "1.5",
    "constraints": [
      "Support up to 1000 nodes",
      "Max 6 hops to propagate",
      "Handle 30% malicious nodes",
      "Maintain 99% delivery rate"
    ],
    "examples": [
      { "input": "Send message from node 1", "output": "Delivered to 95% nodes" },
      { "input": "Malicious node detected", "output": "Peer blacklisted" }
    ],
    "initialCode": {
      "javascript": "class P2PSimulator {\n    constructor(nodeCount, maliciousPercentage) {\n        this.nodeCount = nodeCount;\n        this.maliciousPercentage = maliciousPercentage;\n    }\n    \n    propagateMessage(senderId, message) {\n        // Implement gossip protocol metrics reporting\n        return { deliveryRate: 0.0, hopsUsed: 0, blacklistedCount: 0 };\n    }\n}",
      "typescript": "interface SimulationResult {\n    deliveryRate: number;\n    hopsUsed: number;\n    blacklistedCount: number;\n}\n\nclass P2PSimulator {\n    private nodeCount: number;\n    private maliciousPercentage: number;\n\n    constructor(nodeCount: number, maliciousPercentage: number) {\n        this.nodeCount = nodeCount;\n        this.maliciousPercentage = maliciousPercentage;\n    }\n    \n    public propagateMessage(senderId: number, message: string): SimulationResult {\n        return { deliveryRate: 0, hopsUsed: 0, blacklistedCount: 0 };\n    }\n}",
      "python": "class P2PSimulator:\n    def __init__(self, node_count: int, malicious_percentage: float):\n        self.node_count = node_count\n        self.malicious_percentage = malicious_percentage\n        \n    def propagate_message(self, sender_id: int, message: str) -> dict:\n        # Returns metrics map keys: 'deliveryRate', 'hopsUsed', 'blacklistedCount'\n        return {\"deliveryRate\": 0.0, \"hopsUsed\": 0, \"blacklistedCount\": 0}",
      "java": "import java.util.*;\n\npublic class P2PSimulator {\n    private int nodeCount;\n    private double maliciousPercentage;\n\n    public P2PSimulator(int nodeCount, double maliciousPercentage) {\n        this.nodeCount = nodeCount;\n        this.maliciousPercentage = maliciousPercentage;\n    }\n    \n    public Map<String, Object> propagateMessage(int senderId, String message) {\n        Map<String, Object> stats = new HashMap<>();\n        stats.put(\"deliveryRate\", 0.0);\n        stats.put(\"hopsUsed\", 0);\n        stats.put(\"blacklistedCount\", 0);\n        return stats;\n    }\n}",
      "cpp": "#include <string>\n#include <map>\n#include <any>\n\nclass P2PSimulator {\nprivate:\n    int nodeCount;\n    double maliciousPercentage;\n\npublic:\n    P2PSimulator(int nodeCount, double maliciousPercentage) {\n        this.nodeCount = nodeCount;\n        this.maliciousPercentage = maliciousPercentage;\n    }\n    \n    std::map<std::string, double> propagateMessage(int senderId, const std::string& message) {\n        return { {\"deliveryRate\", 0.0}, {\"hopsUsed\", 0.0}, {\"blacklistedCount\", 0.0} };\n    }\n};",
      "c": "#include <stdlib.h>\n\ntypedef struct {\n    double deliveryRate;\n    int hopsUsed;\n    int blacklistedCount;\n} SimulationResult;\n\nSimulationResult propagateMessage(int nodeCount, double maliciousPercentage, int senderId, const char* message) {\n    SimulationResult res = {0.0, 0, 0};\n    return res;\n}",
      "go": "package main\n\ntype SimulationResult struct {\n    DeliveryRate     float64\n    HopsUsed         int\n    BlacklistedCount int\n}\n\ntype P2PSimulator struct {\n    NodeCount           int\n    MaliciousPercentage float64\n}\n\nfunc NewP2PSimulator(nodeCount int, maliciousPercentage float64) *P2PSimulator {\n    return &P2PSimulator{NodeCount: nodeCount, MaliciousPercentage: maliciousPercentage}\n}\n\nfunc (p *P2PSimulator) PropagateMessage(senderId int, message string) SimulationResult {\n    return SimulationResult{DeliveryRate: 0.0, HopsUsed: 0, BlacklistedCount: 0}\n}"
    }
  },
  {
    "id": 8,
    "title": "Gas Optimizer",
    "description": "Optimize Solidity code to reduce gas costs. Analyze storage patterns, loop efficiency, and suggest cheaper alternatives using Yul assembly where appropriate.",
    "difficulty": "Intermediate",
    "reward": "0.8",
    "constraints": [
      "Reduce gas by min 30%",
      "Maintain exact functionality",
      "No storage slot waste",
      "Optimize calldata usage"
    ],
    "examples": [
      { "input": "Unoptimized contract", "output": "Gas saved: 45%" },
      { "input": "Storage optimization", "output": "Pack variables into slots" }
    ],
    "initialCode": {
      "javascript": "function optimizeGas(solidityCode) {\n    // Analyze structure, pack variables and return optimized Solidity code\n    return solidityCode;\n}",
      "typescript": "function optimizeGas(solidityCode: string): string {\n    return solidityCode;\n}",
      "python": "def optimize_gas(solidity_code: str) -> str:\n    return solidity_code",
      "java": "public class GasOptimizer {\n    public String optimizeGas(String solidityCode) {\n        return solidityCode;\n    }\n}",
      "cpp": "#include <string>\n\nclass GasOptimizer {\npublic:\n    std::string optimizeGas(const std::string& solidityCode) {\n        return solidityCode;\n    }\n};",
      "c": "char* optimizeGas(const char* solidityCode) {\n    // Returns pointer to newly optimized code variant string block\n    return (char*)solidityCode;\n}",
      "go": "package main\n\nfunc optimizeGas(solidityCode string) string {\n    return solidityCode\n}"
    }
  },
  {
    "id": 9,
    "title": "Cross-Chain Bridge",
    "description": "Implement a lightweight cross-chain message passing protocol. Support message verification through merkle proofs and handle chain reorganizations.",
    "difficulty": "Expert",
    "reward": "5.0",
    "constraints": [
      "Support 3 EVM chains",
      "Finality time < 10 min",
      "Security against 51% attacks",
      "Maximum 0.1% slippage"
    ],
    "examples": [
      { "input": "Send 10 ETH to Polygon", "output": "Bridge tx: 0x123..." },
      { "input": "Chain reorg detected", "output": "Rollback message" }
    ],
    "initialCode": {
      "javascript": "class CrossChainBridge {\n    constructor(chains) {\n        this.chains = chains;\n        this.merkleRoots = new Map();\n    }\n    \n    sendMessage(sourceChain, targetChain, message, proof) {\n        // Process state transition mapping routes\n        return false;\n    }\n    \n    handleReorg(chainId, depth) {\n        // Perform transactional rollbacks\n    }\n}",
      "typescript": "class CrossChainBridge {\n    private chains: string[];\n    private merkleRoots: Map<string, string>;\n\n    constructor(chains: string[]) {\n        this.chains = chains;\n        this.merkleRoots = new Map();\n    }\n    \n    public sendMessage(sourceChain: string, targetChain: string, message: string, proof: string[]): boolean {\n        return false;\n    }\n    \n    public handleReorg(chainId: string, depth: number): void {\n        // Handle state rollbacks\n    }\n}",
      "python": "class CrossChainBridge:\n    def __init__(self, chains: list[str]):\n        self.chains = chains\n        self.merkle_roots = {}\n        \n    def send_message(self, source_chain: str, target_chain: str, message: str, proof: list[str]) -> bool:\n        return False\n        \n    def handle_reorg(self, chain_id: str, depth: int) -> None:\n        pass",
      "java": "import java.util.*;\n\npublic class CrossChainBridge {\n    private List<String> chains;\n    private Map<String, String> merkleRoots;\n\n    public CrossChainBridge(List<String> chains) {\n        this.chains = chains;\n        this.merkleRoots = new HashMap<>();\n    }\n    \n    public boolean sendMessage(String sourceChain, String targetChain, String message, List<String> proof) {\n        return false;\n    }\n    \n    public void handleReorg(String chainId, int depth) {\n        // Execute transactional rollbacks\n    }\n}",
      "cpp": "#include <vector>\n#include <string>\n#include <map>\n\nclass CrossChainBridge {\nprivate:\n    std::vector<std::string> chains;\n    std::map<std::string, std::string> merkleRoots;\n\npublic:\n    CrossChainBridge(std::vector<std::string> chains) : chains(chains) {}\n    \n    bool sendMessage(const std::string& sourceChain, const std::string& targetChain, const std::string& message, const std::vector<std::string>& proof) {\n        return false;\n    }\n    \n    void handleReorg(const std::string& chainId, int depth) {\n        // Execute structural state unwinding\n    }\n};",
      "c": "#include <stdbool>\n\ntypedef struct {\n    char** chains;\n    int chainCount;\n} CrossChainBridge;\n\nbool sendBridgeMessage(CrossChainBridge* bridge, const char* source, const char* target, const char* msg, char** proof, int proofLen) {\n    return false;\n}\n\nvoid handleBridgeReorg(CrossChainBridge* bridge, const char* chainId, int depth) {\n    // Adjust internal log pointer weights\n}",
      "go": "package main\n\ntype CrossChainBridge struct {\n    Chains      []string\n    MerkleRoots map[string]string\n}\n\nfunc NewCrossChainBridge(chains []string) *CrossChainBridge {\n    return &CrossChainBridge{\n        Chains:      chains,\n        MerkleRoots: make(map[string]string),\n    }\n}\n\nfunc (b *CrossChainBridge) SendMessage(sourceChain string, targetChain string, message string, proof []string) bool {\n    return false\n}\n\nfunc (b *CrossChainBridge) HandleReorg(chainId string, depth int) {\n    // Reverse transactions to restore validity bounds\n}"
    }
  },
  {
    "id": 10,
    "title": "Fibonacci Optimizer",
    "description": "Implement an efficient function to calculate the nth Fibonacci number. Your solution should handle large inputs (n up to 10^6) efficiently using either matrix exponentiation or dynamic programming with space optimization.",
    "difficulty": "Easy",
    "reward": "0.5",
    "constraints": [
      "Time complexity: O(log n) or O(n)",
      "Space complexity: O(1)",
      "Input: 0 ≤ n ≤ 1,000,000",
      "Output: Fibonacci(n) % 1,000,000,007"
    ],
    "examples": [
      { "input": "n = 0", "output": "0" },
      { "input": "n = 1", "output": "1" },
      { "input": "n = 10", "output": "55" },
      { "input": "n = 100", "output": "687995182" }
    ],
    "initialCode": {
      "javascript": "function fibonacci(n) {\n    // Handle edge cases\n    if (n <= 1) return n;\n    \n    const MOD = 1000000007;\n    // Implement efficient solution\n    let prev = 0, curr = 1;\n    for (let i = 2; i <= n; i++) {\n        let next = (prev + curr) % MOD;\n        prev = curr;\n        curr = next;\n    }\n    return curr;\n}",
      "typescript": "function fibonacci(n: number): number {\n    if (n <= 1) return n;\n    const MOD = 1000000007;\n    let prev = 0, curr = 1;\n    for (let i = 2; i <= n; i++) {\n        let next = (prev + curr) % MOD;\n        prev = curr;\n        curr = next;\n    }\n    return curr;\n}",
      "python": "def fibonacci(n: int) -> int:\n    if n <= 1:\n        return n\n    MOD = 1000000007\n    prev, curr = 0, 1\n    for _ in range(2, n + 1):\n        prev, curr = curr, (prev + curr) % MOD\n    return curr",
      "java": "public class Solution {\n    public int fibonacci(int n) {\n        if (n <= 1) return n;\n        int MOD = 1000000007;\n        int prev = 0, curr = 1;\n        for (int i = 2; i <= n; i++) {\n            int next = (prev + curr) % MOD;\n            prev = curr;\n            curr = next;\n        }\n        return curr;\n    }\n}",
      "cpp": "class Solution {\npublic:\n    int fibonacci(int n) {\n        if (n <= 1) return n;\n        int MOD = 1000000007;\n        int prev = 0, curr = 1;\n        for (int i = 2; i <= n; i++) {\n            int next = (prev + curr) % MOD;\n            prev = curr;\n            curr = next;\n        }\n        return curr;\n    }\n};",
      "c": "int fibonacci(int n) {\n    if (n <= 1) return n;\n    int MOD = 1000000007;\n    int prev = 0, curr = 1;\n    for (int i = 2; i <= n; i++) {\n        int next = (prev + curr) % MOD;\n        prev = curr;\n        curr = next;\n    }\n    return curr;\n}",
      "go": "package main\n\nfunc fibonacci(n int) int {\n    if n <= 1 {\n        return n\n    }\n    MOD := 1000000007\n    prev, curr := 0, 1\n    for i := 2; i <= n; i++ {\n        next := (prev + curr) % MOD\n        prev = curr\n        curr = next\n    }\n    return curr\n}"
    }
  },
  {
    "id": 11,
    "title": "Sliding Window Rate Limiter",
    "description": "Design an in-memory Sliding Window Log Rate Limiter class to restrict a client's API requests within a sliding time window. The rate limiter evaluates requests in real-time based on high-resolution timestamps (in milliseconds). When a request arrives, the system must drop all log entries older than (currentTimestamp - windowSize) and determine if adding the new request exceeds the maximum allowed threshold.",
    "difficulty": "Medium",
    "reward": "1.0",
    "constraints": [
      "Time complexity per request: O(K) where K is the number of expired requests dropped, average O(1)",
      "Space complexity: O(MaxRequestsPerWindow) per client",
      "Timestamps are strictly increasing integers: 0 ≤ timestamp ≤ 2^53 - 1",
      "Window size is defined in milliseconds: windowSize > 0",
      "Max capacity threshold: maxRequests > 0"
    ],
    "examples": [
      { 
        "input": "windowSize = 1000, maxRequests = 2; requests at timestamps: [100, 500, 1050, 1500]", 
        "output": "[true, true, true, false]"
      }
    ],
    "initialCode": {
      "javascript": "class SlidingWindowRateLimiter {\n    constructor(windowSize, maxRequests) {\n        this.windowSize = windowSize;\n        this.maxRequests = maxRequests;\n        this.requestLog = [];\n    }\n    \n    allowRequest(timestamp) {\n        // Your code here\n        return false;\n    }\n}",
      "typescript": "class SlidingWindowRateLimiter {\n    private windowSize: number;\n    private maxRequests: number;\n    private requestLog: number[];\n\n    constructor(windowSize: number, maxRequests: number) {\n        this.windowSize = windowSize;\n        this.maxRequests = maxRequests;\n        this.requestLog = [];\n    }\n    \n    public allowRequest(timestamp: number): boolean {\n        // Your code here\n        return false;\n    }\n}",
      "python": "class SlidingWindowRateLimiter:\n    def __init__(self, window_size: int, max_requests: int):\n        self.window_size = window_size\n        self.max_requests = max_requests\n        self.request_log = []\n        \n    def allow_request(self, timestamp: int) -> bool:\n        # Your code here\n        return False",
      "java": "import java.util.*;\n\npublic class SlidingWindowRateLimiter {\n    private int windowSize;\n    private int maxRequests;\n    private Queue<Long> requestLog;\n\n    public SlidingWindowRateLimiter(int windowSize, int maxRequests) {\n        this.windowSize = windowSize;\n        this.maxRequests = maxRequests;\n        this.requestLog = new LinkedList<>();\n    }\n    \n    public boolean allowRequest(long timestamp) {\n        // Your code here\n        return false;\n    }\n}",
      "cpp": "#include <queue>\n\nclass SlidingWindowRateLimiter {\nprivate:\n    int windowSize;\n    int maxRequests;\n    std::queue<long long> requestLog;\n\npublic:\n    SlidingWindowRateLimiter(int windowSize, int maxRequests) {\n        this.windowSize = windowSize;\n        this.maxRequests = maxRequests;\n    }\n    \n    bool allowRequest(long long timestamp) {\n        // Your code here\n        return false;\n    }\n};",
      "c": "#include <stdbool>\n#include <stdlib.h>\n\ntypedef struct {\n    int windowSize;\n    int maxRequests;\n    long long* requestLog;\n    int head;\n    int tail;\n    int capacity;\n} SlidingWindowRateLimiter;\n\nSlidingWindowRateLimiter* createRateLimiter(int windowSize, int maxRequests, int capacity) {\n    SlidingWindowRateLimiter* limiter = (SlidingWindowRateLimiter*)malloc(sizeof(SlidingWindowRateLimiter));\n    limiter->windowSize = windowSize;\n    limiter->maxRequests = maxRequests;\n    limiter->requestLog = (long long*)malloc(capacity * sizeof(long long));\n    limiter->head = 0;\n    limiter->tail = 0;\n    limiter->capacity = capacity;\n    return limiter;\n}\n\nbool allowRequest(SlidingWindowRateLimiter* limiter, long long timestamp) {\n    // Your code here\n    return false;\n}",
      "go": "package main\n\ntype SlidingWindowRateLimiter struct {\n    windowSize int\n    maxRequests int\n    requestLog []int64\n}\n\nfunc NewRateLimiter(windowSize int, maxRequests int) *SlidingWindowRateLimiter {\n    return &SlidingWindowRateLimiter{\n        windowSize:  windowSize,\n        maxRequests: maxRequests,\n        requestLog:  make([]int64, 0),\n    }\n}\n\nfunc (this *SlidingWindowRateLimiter) AllowRequest(timestamp int64) bool {\n    // Your code here\n    return false;\n}"
    }
  },
  {
    "id": 12,
    "title": "Merkle Tree Validator",
    "description": "Build a binary Merkle tree from a list of transactions and verify if a given transaction exists in the tree. The Merkle root and internal nodes should be computed dynamically via paired hashing. You must also supply a method to generate a cryptographic audit proof path.",
    "difficulty": "Medium",
    "reward": "1.2",
    "constraints": [
      "Number of transactions: power of 2 between 2 and 1024",
      "Assume a pre-imported or built-in SHA-256 standard utility method",
      "Verify proof path length: log2(n)",
      "Handle duplicate transactions gracefully"
    ],
    "examples": [
      { "input": "transactions = ['a','b','c','d'], prove 'b'", "output": "true" },
      { "input": "transactions = ['x','y'], prove 'z'", "output": "false" }
    ],
    "initialCode": {
      "javascript": "class MerkleTree {\n    constructor(transactions) {\n        this.transactions = transactions;\n        this.root = this.buildTree(transactions);\n    }\n    \n    // Helper function provided for hashing: sha256(string) -> string\n    buildTree(transactions) {\n        // Return the root hash string\n        return \"\";\n    }\n    \n    getProof(transaction) {\n        // Return array of proof objects/hashes\n        return [];\n    }\n    \n    verifyProof(transaction, proof, root) {\n        // Return boolean status matching validation\n        return false;\n    }\n}",
      "typescript": "class MerkleTree {\n    private transactions: string[];\n    public root: string;\n\n    constructor(transactions: string[]) {\n        this.transactions = transactions;\n        this.root = this.buildTree(transactions);\n    }\n    \n    // Assume built-in/accessible utility: sha256(data: string): string\n    private buildTree(transactions: string[]): string {\n        return \"\";\n    }\n    \n    public getProof(transaction: string): string[] {\n        return [];\n    }\n    \n    public verifyProof(transaction: string, proof: string[], root: string): boolean {\n        return false;\n    }\n}",
      "python": "import hashlib\n\nclass MerkleTree:\n    def __init__(self, transactions: list[str]):\n        self.transactions = transactions\n        self.root = self.build_tree(transactions)\n        \n    def sha256(self, data: str) -> str:\n        return hashlib.sha256(data.encode('utf-8')).hexdigest()\n        \n    def build_tree(self, transactions: list[str]) -> str:\n        return \"\"\n        \n    def get_proof(self, transaction: str) -> list[str]:\n        return []\n        \n    def verify_proof(self, transaction: str, proof: list[str], root: str) -> bool:\n        return False",
      "java": "import java.util.*;\nimport java.security.MessageDigest;\n\npublic class MerkleTree {\n    private List<String> transactions;\n    private String root;\n\n    public MerkleTree(List<String> transactions) {\n        this.transactions = transactions;\n        this.root = buildTree(transactions);\n    }\n    \n    private String sha256(String base) {\n        try {\n            MessageDigest digest = MessageDigest.getInstance(\"SHA-256\");\n            byte[] hash = digest.digest(base.getBytes(\"UTF-8\"));\n            StringBuilder hexString = new StringBuilder();\n            for (byte b : hash) {\n                String hex = Integer.toHexString(0xff & b);\n                if (hex.length() == 1) hexString.append('0');\n                hexString.append(hex);\n            }\n            return hexString.toString();\n        } catch(Exception ex) {\n            throw new RuntimeException(ex);\n        }\n    }\n    \n    private String buildTree(List<String> txs) {\n        return \"\";\n    }\n    \n    public List<String> getProof(String transaction) {\n        return new ArrayList<>();\n    }\n    \n    public boolean verifyProof(String transaction, List<String> proof, String expectedRoot) {\n        return false;\n    }\n}",
      "cpp": "#include <vector>\n#include <string>\n\nclass MerkleTree {\nprivate:\n    std::vector<std::string> transactions;\n    std::string root;\n    \n    std::string sha256(const std::string& str) {\n        // Assume a pre-defined standard hashing conversion injection\n        return \"\";\n    }\n\npublic:\n    MerkleTree(std::vector<std::string> txs) : transactions(txs) {\n        root = buildTree(transactions);\n    }\n    \n    std::string buildTree(const std::vector<std::string>& txs) {\n        return \"\";\n    }\n    \n    std::vector<std::string> getProof(const std::string& transaction) {\n        return {};\n    }\n    \n    bool verifyProof(const std::string& transaction, const std::vector<std::string>& proof, const std::string& expectedRoot) {\n        return false;\n    }\n};",
      "c": "#include <string.h>\n#include <stdbool>\n#include <stdlib.h>\n\n// Utility function declaration injected by runtime env\nvoid calculate_sha256(const char* input, char* output);\n\ntypedef struct {\n    char** transactions;\n    int txCount;\n    char root[65];\n} MerkleTree;\n\nMerkleTree* createMerkleTree(char** txs, int count) {\n    MerkleTree* tree = (MerkleTree*)malloc(sizeof(MerkleTree));\n    tree->transactions = txs;\n    tree->txCount = count;\n    // implementation leaves tree structure initialization hooks here\n    return tree;\n}\n\nbool verifyMerkleProof(const char* tx, char** proof, int proofLength, const char* expectedRoot) {\n    // Your verification logic here\n    return false;\n}",
      "go": "package main\n\nimport (\n    \"crypto/sha256\"\n    \"encoding/hex\"\n)\n\ntype MerkleTree struct {\n    Transactions []string\n    Root         string\n}\n\nfunc NewMerkleTree(txs []string) *MerkleTree {\n    tree := &MerkleTree{Transactions: txs}\n    tree.Root = tree.buildTree(txs)\n    return tree\n}\n\nfunc (m *MerkleTree) hash(data string) string {\n    h := sha256.New()\n    h.Write([]byte(data))\n    return hex.EncodeToString(h.Sum(nil))\n}\n\nfunc (m *MerkleTree) buildTree(txs []string) string {\n    return \"\"\n}\n\nfunc (m *MerkleTree) GetProof(tx string) []string {\n    return []string{}\n}\n\nfunc (m *MerkleTree) VerifyProof(tx string, proof []string, expectedRoot string) bool {\n    return false;\n}"
    }
  }
];

export const getProblemsByDifficulty = (difficulty: string) => {
  return DEFAULT_PROBLEMS.filter(p => p.difficulty.toLowerCase() === difficulty.toLowerCase());
};

export const getProblemById = (id: number) => {
  return DEFAULT_PROBLEMS.find(p => p.id === id);
};