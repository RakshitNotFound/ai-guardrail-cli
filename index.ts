// index.ts
import { Command } from 'commander';
import { scanFile } from './scanner';
import { llmScanFile } from './llm-scanner';
import * as fs from 'fs';

const program = new Command();

program
  .name('ai-guardrail')
  .description('Defender for AI Non-Deterministic Outcomes')
  .argument('<file>', 'File to scan')
  .option('--llm', 'Enable DeepSeek semantic review')
  .action(async (file: string, options: { llm?: boolean }) => {
    const chalk = (await import('chalk')).default;

    if (!fs.existsSync(file)) {
      console.error(chalk.red(`File not found: ${file}`));
      process.exit(1);
    }

    console.log(chalk.blue(`\n🔍 Scanning ${file} for AI guardrail violations...`));
    
    // 1. Static Analysis (Local)
    const staticIssues = scanFile(file);
    if (staticIssues.length > 0) {
      console.log(chalk.yellow('\n--- Static Analysis Issues ---'));
      staticIssues.forEach((issue) => {
        const color = issue.severity === 'HIGH' ? chalk.red : chalk.yellow;
        console.log(color(`[${issue.severity}] Line ${issue.line}: ${issue.issue}`));
      });
    } else {
       console.log(chalk.green('\n✅ Static Analysis: No issues found.'));
    }

    // 2. LLM Semantic Analysis (DeepSeek)
    if (options.llm) {
      const llmIssues = await llmScanFile(file);
      if (llmIssues.length > 0) {
        console.log(chalk.magenta('\n--- DeepSeek Semantic Issues ---'));
        llmIssues.forEach((issue: any) => {
          const color = issue.severity === 'HIGH' ? chalk.red : chalk.yellow;
          console.log(color(`[${issue.severity}] Line ${issue.line}: ${issue.issue}`));
        });
      } else {
        console.log(chalk.green('\n✅ DeepSeek: No semantic issues found.'));
      }
    }
    console.log('\n');
  });

program.parse();