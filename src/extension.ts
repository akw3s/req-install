import * as vscode from 'vscode';
import * as path from 'path';

export function activate(context: vscode.ExtensionContext) {
    const disposable = vscode.commands.registerCommand(
        'extension.installRequirements',
        async (fileUri: vscode.Uri) => {

            if (!fileUri) {
                vscode.window.showErrorMessage("No file selected!");
                return;
            }

            const filePath = fileUri.fsPath;

            const filename = path.basename(filePath);
            if (filename !== "requirements.txt") {
                vscode.window.showErrorMessage("This command only works on requirements.txt");
                return;
            }

            const terminal = vscode.window.createTerminal("Pip Installer");
            terminal.show();
            terminal.sendText(`pip install -r "${filePath}"`);
        }
    );

    context.subscriptions.push(disposable);
}

export function deactivate() {}
