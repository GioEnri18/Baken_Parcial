"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const child_process_1 = require("child_process");
const node_fetch_1 = __importDefault(require("node-fetch"));
const path_1 = __importDefault(require("path"));
async function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }
async function serverReady(base, timeout = 20000) {
    const start = Date.now();
    while (Date.now() - start < timeout) {
        try {
            const r = await (0, node_fetch_1.default)(base);
            if (r.ok)
                return true;
        }
        catch { }
        await sleep(500);
    }
    return false;
}
async function main() {
    const base = process.env.BASE_URL || 'http://localhost:3001';
    let child;
    if (!(await serverReady(base, 2000))) {
        child = (0, child_process_1.spawn)('npm', ['run', 'start:dev'], { cwd: path_1.default.join(__dirname, '..'), stdio: 'inherit', shell: true });
        const ok = await serverReady(base, 20000);
        if (!ok)
            throw new Error('Servidor no levantó en tiempo');
    }
    const runner = (0, child_process_1.spawn)('npm', ['run', 'demo-flow'], { cwd: path_1.default.join(__dirname, '..'), stdio: 'inherit', shell: true });
    runner.on('exit', code => {
        if (child) {
            child.kill();
        }
        process.exit(code ?? 1);
    });
}
main().catch(e => { console.error(e); process.exit(1); });
//# sourceMappingURL=demo-flow-auto.js.map