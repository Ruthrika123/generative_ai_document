import * as vscode from 'vscode';
import axios from 'axios';

export function activate(context: vscode.ExtensionContext) {
  console.log('AI Code Agent extension activated');

  const genDisposable = vscode.commands.registerCommand('aiCodeAgent.generateDocs', async () => {
    const editor = vscode.window.activeTextEditor;
    if (!editor) {
      vscode.window.showErrorMessage('No active editor');
      return;
    }
    const selection = editor.selection;
    const code = editor.document.getText(selection.isEmpty ? undefined : selection);
    if (!code) {
      vscode.window.showInformationMessage('Select code or open a file to generate docs.');
      return;
    }
    try {
      const resp = await axios.post('http://localhost:8000/generate-docs', {
        code,
        language: editor.document.languageId
      }, { timeout: 20000 });
      const doc = resp.data?.docstring || '[no doc returned]';
      // Insert the generated docstring above the selection
      await editor.edit(editBuilder => {
        const insertPos = selection.isEmpty ? new vscode.Position(0,0) : new vscode.Position(selection.start.line, 0);
        editBuilder.insert(insertPos, doc + '\n\n');
      });
      vscode.window.showInformationMessage('Docstring generated and inserted.');
    } catch (err: any) {
      vscode.window.showErrorMessage('Error generating docstring: ' + (err.message || err));
    }
  });

  const analyzeDisposable = vscode.commands.registerCommand('aiCodeAgent.analyzeCode', async () => {
    const editor = vscode.window.activeTextEditor;
    if (!editor) {
      vscode.window.showErrorMessage('No active editor');
      return;
    }
    const code = editor.document.getText();
    try {
      const resp = await axios.post('http://localhost:8000/analyze', { code });
      const data = resp.data || {};
      vscode.window.showInformationMessage('Analysis: LOC=' + data.lines_of_code + ', CC=' + data.cyclomatic_complexity.toFixed(2));
    } catch (err: any) {
      vscode.window.showErrorMessage('Error analyzing code: ' + (err.message || err));
    }
  });

  context.subscriptions.push(genDisposable, analyzeDisposable);
}

export function deactivate() {}
