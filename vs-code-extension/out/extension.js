"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = __importStar(require("vscode"));
const axios_1 = __importDefault(require("axios"));
function activate(context) {
    console.log('AI Code Agent extension activated');
    const genDisposable = vscode.commands.registerCommand('aiCodeAgent.generateDocs', () => __awaiter(this, void 0, void 0, function* () {
        var _a;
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
            const resp = yield axios_1.default.post('http://localhost:8000/generate-docs', {
                code,
                language: editor.document.languageId
            }, { timeout: 20000 });
            const doc = ((_a = resp.data) === null || _a === void 0 ? void 0 : _a.docstring) || '[no doc returned]';
            // Insert the generated docstring above the selection
            yield editor.edit(editBuilder => {
                const insertPos = selection.isEmpty ? new vscode.Position(0, 0) : new vscode.Position(selection.start.line, 0);
                editBuilder.insert(insertPos, doc + '\n\n');
            });
            vscode.window.showInformationMessage('Docstring generated and inserted.');
        }
        catch (err) {
            vscode.window.showErrorMessage('Error generating docstring: ' + (err.message || err));
        }
    }));
    const analyzeDisposable = vscode.commands.registerCommand('aiCodeAgent.analyzeCode', () => __awaiter(this, void 0, void 0, function* () {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            vscode.window.showErrorMessage('No active editor');
            return;
        }
        const code = editor.document.getText();
        try {
            const resp = yield axios_1.default.post('http://localhost:8000/analyze', { code });
            const data = resp.data || {};
            vscode.window.showInformationMessage('Analysis: LOC=' + data.lines_of_code + ', CC=' + data.cyclomatic_complexity.toFixed(2));
        }
        catch (err) {
            vscode.window.showErrorMessage('Error analyzing code: ' + (err.message || err));
        }
    }));
    context.subscriptions.push(genDisposable, analyzeDisposable);
}
function deactivate() { }
