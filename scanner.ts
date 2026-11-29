// scanner.ts
import * as ts from 'typescript';
import * as fs from 'fs';

export interface ScanResult {
  file: string;
  line: number;
  issue: string;
  severity: 'HIGH' | 'MEDIUM';
}

export function scanFile(filePath: string): ScanResult[] {
  const sourceCode = fs.readFileSync(filePath, 'utf8');
  const sourceFile = ts.createSourceFile(filePath, sourceCode, ts.ScriptTarget.Latest, true);
  const issues: ScanResult[] = [];

  function visit(node: ts.Node) {
    // Check for eval()
    if (ts.isCallExpression(node) && node.expression.getText() === 'eval') {
      const { line } = sourceFile.getLineAndCharacterOfPosition(node.getStart());
      issues.push({ file: filePath, line: line + 1, issue: 'Dangerous use of eval().', severity: 'HIGH' });
    }

    // Check for hardcoded keys
    if (ts.isVariableDeclaration(node) && node.initializer && ts.isStringLiteral(node.initializer)) {
      const varName = node.name.getText().toLowerCase();
      const value = node.initializer.text;
      if ((varName.includes('key') || varName.includes('secret')) && value.length > 10) {
        const { line } = sourceFile.getLineAndCharacterOfPosition(node.getStart());
        issues.push({ file: filePath, line: line + 1, issue: `Hardcoded secret in '${node.name.getText()}'.`, severity: 'HIGH' });
      }
    }

    // Check for child_process exec
    if (ts.isCallExpression(node) && node.expression.getText().includes('exec')) {
      const { line } = sourceFile.getLineAndCharacterOfPosition(node.getStart());
      issues.push({ file: filePath, line: line + 1, issue: 'Usage of exec(). Risk of command injection.', severity: 'MEDIUM' });
    }

    ts.forEachChild(node, visit);
  }

  visit(sourceFile);
  return issues;
}