import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {

	const provider: vscode.DebugConfigurationProvider = {
		resolveDebugConfiguration(_folder, config) {
			if (!config.type && !config.request && !config.name) {
				const editor = vscode.window.activeTextEditor;

				if (!editor || editor.document.languageId !== 'lua') {
					vscode.window.showInformationMessage('Open a Lua file to debug.');
					return undefined;
				}

				config.type = 'moonbridge';
				config.request = 'launch';
				config.name = 'Debug current Lua file';
				config.program = '${file}';
				config.stopOnEntry = false;
			}

			return config;
		}
	};

	context.subscriptions.push(
		vscode.debug.registerDebugConfigurationProvider('moonbridge', provider)
	);
}

export function deactivate() { }
