# AI Guardrail CLI 🛡️

A multi-layered security CLI tool designed to defend against non-deterministic outcomes in AI-generated code. 

## The Problem
AI coding assistants (like Copilot or Cursor) are fast, but they often hallucinate dangerous code (e.g., hardcoded secrets, `eval()`, command injections). 

## The Solution
This CLI provides **two layers of defense**:
1. **Static Analysis (Local):** Uses the TypeScript Compiler API to parse the Abstract Syntax Tree (AST) and instantly catch known dangerous patterns without network calls.
2. **LLM Semantic Review:** Integrates with **DeepSeek-Coder** to perform deep logic analysis and catch subtle vulnerabilities.

## Usage
```bash
# 1. Install dependencies
npm install

# 2. Run static analysis only
npm start bad-ai-code.ts

# 3. Run static analysis + DeepSeek LLM review
# (Set your API key first)
set DEEPSEEK_API_KEY="your-key-here"
npm start bad-ai-code.ts --llm
