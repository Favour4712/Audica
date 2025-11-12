# 🔐 AUDICA

**Decentralized Prediction Markets for Smart Contract Security**

Bet on bugs. Profit from exploits. Secure the future.

---

## 📋 Overview

Audica is a decentralized prediction market protocol where security researchers, developers, and traders can bet on whether smart contracts contain exploitable vulnerabilities. By creating financial incentives around security research, Audica transforms bug hunting into a transparent, market-driven activity.

### Key Features

- 🎯 **Create Markets** - Deploy prediction markets for any smart contract
- 💰 **Place Bets** - Bet on whether bugs exist (YES) or contracts are secure (NO)
- 🔍 **Submit Exploits** - Prove vulnerabilities and earn rewards
- 📊 **Track Performance** - Monitor your positions, P&L, and rankings
- 🏆 **Trustless Resolution** - No arbiters needed - exploits are cryptographically verified

---

## 🏗️ Architecture

### Smart Contracts

```
src/
├── core/
│   ├── AudicaFactory.sol       # Factory for creating markets
│   ├── PredictionMarket.sol    # Individual market logic
│   └── ExploitValidator.sol    # Validates exploit submissions
├── distribution/
│   └── RewardDistributor.sol   # Handles payouts
├── registry/
│   └── AudicaRegistry.sol      # Contract registry & metadata
└── mock/
    └── MockUSDC.sol            # Testnet token for betting
```

### Contract Responsibilities

**AudicaFactory**
- Creates new prediction markets
- Tracks all markets globally
- Provides discovery and filtering

**PredictionMarket**
- Manages betting on individual contracts
- Tracks YES/NO pools
- Handles exploit submissions
- Resolves markets and distributes rewards

**ExploitValidator**
- Verifies submitted exploits
- Executes exploit proofs in sandbox
- Provides objective validation

**RewardDistributor**
- Calculates winnings based on pool shares
- Handles token distributions
- Tracks payout history

**AudicaRegistry**
- Maintains registry of target contracts
- Stores contract metadata
- Enables search and discovery

---

## 🚀 Getting Started

### Prerequisites

- [Foundry](https://book.getfoundry.sh/getting-started/installation)
- Node.js 18+
- Git

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/audica.git
cd audica

# Install Foundry dependencies
forge install

# Build contracts
forge build

# Run tests
forge test

# Run tests with gas reporting
forge test --gas-report

# Run tests with coverage
forge coverage
```

### Deployment (Base Sepolia)

```bash
# Set up environment variables
cp .env.example .env
# Add your PRIVATE_KEY and RPC_URL to .env

# Deploy MockUSDC (testnet only)
forge script script/DeployMockUSDC.s.sol:DeployMockUSDC --rpc-url base-sepolia --broadcast --verify

# Deploy Audica contracts
forge script script/Deploy.s.sol:DeployAudica --rpc-url base-sepolia --broadcast --verify
```

### Testing Locally

```bash
# Start local Anvil node
anvil

# In another terminal, deploy to local node
forge script script/Deploy.s.sol:DeployAudica --rpc-url http://localhost:8545 --broadcast

# Run integration tests
forge test --match-contract FullFlow -vvv
```

---

## 📖 How It Works

### 1. Create a Market

A developer or security researcher creates a prediction market for a target smart contract:

```solidity
factory.createMarket(
    targetContract,  // Address of contract to analyze
    30 days,         // Market duration
    "DeFi Protocol X" // Metadata
);
```

### 2. Place Bets

Users bet on whether the contract has exploitable bugs:

```solidity
// Bet that bugs exist
market.betYes(1000 * 10**6); // 1000 USDC

// Bet that contract is secure
market.betNo(500 * 10**6);   // 500 USDC
```

### 3. Submit Exploit

Security researchers who find bugs submit proof:

```solidity
market.submitExploit(exploitProofData);
```

The ExploitValidator executes the exploit to verify it works.

### 4. Market Resolution

Markets resolve in two ways:
- **Exploit Found**: Immediately resolves to YES when valid exploit submitted
- **Time Expired**: Resolves to NO if no exploit found before deadline

### 5. Claim Winnings

Winners claim their share of the pool:

```solidity
market.claimWinnings();
```

Payout is proportional to bet size relative to winning pool.

---

## 🎮 User Flows

### For Security Researchers

1. Browse active markets for high-value targets
2. Analyze contract code for vulnerabilities
3. Place YES bet if vulnerability found
4. Submit exploit proof
5. Earn share of NO pool when exploit validates

### For Contract Deployers

1. List your contract on Audica
2. Place NO bet to show confidence
3. Set market duration for testing period
4. Either win the pool (if secure) or get free security audit (if bugs found)

### For Traders/Speculators

1. Research contracts and assess risk
2. Review market odds and pool sizes
3. Place bets based on analysis
4. Monitor for exploit submissions
5. Claim winnings if prediction correct

---

## 🧪 Testing

### Unit Tests

```bash
# Test individual contracts
forge test --match-contract AudicaFactory
forge test --match-contract PredictionMarket
forge test --match-contract ExploitValidator
```

### Integration Tests

```bash
# Test full user flows
forge test --match-contract FullFlow -vvv
```

### Test Coverage

```bash
forge coverage --report lcov
# Generate HTML report
genhtml lcov.info -o coverage
open coverage/index.html
```

---

## 🔧 Development

### Project Structure

```
audica/
├── src/              # Smart contracts
├── test/             # Test files
├── script/           # Deployment scripts
├── lib/              # Dependencies
├── foundry.toml      # Foundry config
└── README.md
```

### Coding Standards

- Use Solidity 0.8.20+
- Follow [Solidity Style Guide](https://docs.soliditylang.org/en/latest/style-guide.html)
- 100% test coverage for core contracts
- NatSpec documentation for all public functions
- Use OpenZeppelin contracts where applicable

### Common Commands

```bash
# Format code
forge fmt

# Update dependencies
forge update

# Check contract size
forge build --sizes

# Generate gas snapshots
forge snapshot

# Start local node
anvil

# Deploy to local
forge script script/Deploy.s.sol --rpc-url localhost --broadcast
```

---

## 📊 Contract Interfaces

### Key Functions

#### AudicaFactory

```solidity
function createMarket(
    address targetContract,
    uint256 duration,
    string memory metadata
) external returns (address market);

function getMarket(uint256 marketId) external view returns (address);
function getAllMarkets() external view returns (address[] memory);
function getActiveMarkets() external view returns (address[] memory);
```

#### PredictionMarket

```solidity
function betYes(uint256 amount) external;
function betNo(uint256 amount) external;
function submitExploit(bytes memory proofData) external;
function resolveMarket() external;
function claimWinnings() external;

// View functions
function getOdds() external view returns (uint256 yesOdds, uint256 noOdds);
function getUserBets(address user) external view returns (uint256 yes, uint256 no);
function getPotentialWinnings(address user) external view returns (uint256);
```

---

## 🔒 Security Considerations

### Audits

- [ ] Initial internal review
- [ ] External audit (planned)
- [ ] Bug bounty program (post-launch)

### Known Limitations (MVP)

1. **Exploit Validation**: Currently relies on basic execution checks
2. **Flash Loan Attacks**: Markets could be manipulated with large flash loans
3. **Sybil Attacks**: Single user could create multiple accounts
4. **Oracle Dependency**: No price oracles yet (using pool ratios only)

### Best Practices

- Always bet amounts you can afford to lose
- Verify contract addresses before interacting
- Review exploit submissions carefully
- Use hardware wallets for large positions

---

## 🛣️ Roadmap

### Phase 1: MVP (Current)
- ✅ Core prediction market logic
- ✅ Basic exploit validation
- ✅ Base Sepolia deployment
- ✅ MockUSDC for testing

### Phase 2: Enhancement
- [ ] Advanced exploit validation (multi-vector)
- [ ] Reputation system for researchers
- [ ] Market insurance mechanisms
- [ ] Cross-chain support

### Phase 3: Mainnet
- [ ] Professional audit
- [ ] Mainnet deployment
- [ ] Real USDC integration
- [ ] Governance token

### Phase 4: Ecosystem
- [ ] API for integrations
- [ ] Analytics dashboard
- [ ] Mobile app
- [ ] Automated security tooling

---

## 📜 License

MIT License - see [LICENSE](LICENSE) file for details

---

## 🤝 Contributing

Contributions welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Write tests for new functionality
4. Ensure all tests pass
5. Submit a pull request

See [CONTRIBUTING.md](CONTRIBUTING.md) for detailed guidelines.

---

## 📞 Contact & Community

- **Website**: [audica.xyz](https://audica.xyz)
- **Twitter**: [@AudicaProtocol](https://twitter.com/AudicaProtocol)
- **Discord**: [discord.gg/audica](https://discord.gg/audica)
- **GitHub**: [github.com/audica-protocol](https://github.com/audica-protocol)

---

## ⚠️ Disclaimer

Audica is experimental software. Use at your own risk. This is not financial advice. Always DYOR (Do Your Own Research) before participating in prediction markets.

Smart contracts are unaudited. Never invest more than you can afford to lose.

---

**Built with ❤️ by security researchers, for security researchers**

*Making Web3 safer, one bug at a time.*
