# Playwright Execution & Stability Optimization Project

![Playwright](https://img.shields.io/badge/Playwright-45ba4b?style=for-the-badge&logo=Playwright&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![NodeJS](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)

**A Robust, High-Performance Test Automation Framework.**

This project demonstrates the transformation of a legacy, flaky test automation framework into a production-grade Quality Engineering solution. It features **atomic design patterns**, **advanced stability mechanisms**, **parallel execution**, and **detailed impact analysis**.

---

## 🎯 Project Objectives

Building a reliable test automation framework often involves overcoming flakiness, slow execution, and maintenance nightmares. This project directly addresses these challenges by:

1.  **Eliminating Flakiness:** Replacing static waits with dynamic auto-waiting and robust user-facing locators.
2.  **Optimizing Performance:** Implementing full parallelization to drastically reduce execution time.
3.  **Enhancing Maintainability:** Refactoring spaghetti code into a strict, reusable **Page Object Model (POM)**.
4.  **Improving Observability:** Integrating custom logging and comprehensive reporting for rapid debugging.

---

## 📊 Technical Benchmarks: Before vs After

The following metrics demonstrate the tangible impact of the optimization strategies applied in this project.

| Metric | Legacy Framework | Optimized Framework | Improvement |
| :--- | :--- | :--- | :--- |
| **Pass Rate** | 66% (Flaky & Unstable) | **100% (Stable & Reliable)** | **+34% Stability** |
| **Execution Strategy** | Serial Execution | **Fully Parallel (4 Workers)** | **4x Faster** |
| **Wait Mechanism** | Static `waitForTimeout` | **Dynamic Auto-waiting** | **Zero Flakiness** |
| **Locators** | Brittle CSS/XPath | **Resilient `getByRole`** | **Maintenance Free** |
| **Browser Support** | Chromium Only | **Chromium + Firefox** | **+100% Coverage** |
| **Architecture** | Spaghetti Scripting | **Atomic Page Object Model** | **Modular & Clean** |

---

## 🚀 Getting Started

### Prerequisites

-   **Node.js** (v16 or higher)
-   **npm**

### Installation

```bash
# Clone the repository
git clone https://github.com/yashdesai023/playwright-execution-improve-project.git

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install
```

### Configuration

1.  Copy `.env.example` to `.env`.
2.  Update the `.env` file with your credentials (defaults provided for testing).

---

## 🛠️ Execution Commands

Run the tests using the following commands:

| Action | Command |
| :--- | :--- |
| **Run All Tests** | `npx playwright test` |
| **Run Smoke Suite** | `npx playwright test --grep @smoke` |
| **Run Regression** | `npx playwright test --grep @regression` |
| **View Report** | `npx playwright show-report` |

---

<br>

<div align="center">

**Created by Yash Desai**

</div>
