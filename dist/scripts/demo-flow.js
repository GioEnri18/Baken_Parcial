"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_fetch_1 = __importDefault(require("node-fetch"));
async function waitForServer(base, timeoutMs = 15000) {
    const start = Date.now();
    while (Date.now() - start < timeoutMs) {
        try {
            const res = await (0, node_fetch_1.default)(base, { method: 'GET' });
            if (res.ok)
                return;
        }
        catch (_) {
        }
        await new Promise(r => setTimeout(r, 500));
    }
    throw new Error(`Server not ready after ${timeoutMs}ms (${base})`);
}
async function run() {
    const base = process.env.BASE_URL || 'http://localhost:3001';
    const random = Math.floor(Math.random() * 1e6);
    const email = `demo_${random}@test.local`;
    const password = 'Passw0rd!';
    const name = 'Demo User';
    function log(step, data) {
        console.log(`STEP: ${step}`, typeof data === 'string' ? data : JSON.stringify(data));
    }
    await waitForServer(base);
    const regRes = await (0, node_fetch_1.default)(`${base}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, name })
    });
    const regBody = await regRes.json();
    if (!regRes.ok)
        throw new Error(`Register failed: ${JSON.stringify(regBody)}`);
    log('register', regBody);
    const loginRes = await (0, node_fetch_1.default)(`${base}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
    });
    const loginBody = await loginRes.json();
    if (!loginRes.ok || !loginBody.access_token)
        throw new Error(`Login failed: ${JSON.stringify(loginBody)}`);
    log('login', loginBody);
    const token = loginBody.access_token;
    const createRes = await (0, node_fetch_1.default)(`${base}/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ title: 'Demo Task', description: 'Created from demo-flow script' })
    });
    const createBody = await createRes.json();
    if (!createRes.ok)
        throw new Error(`Create task failed: ${JSON.stringify(createBody)}`);
    log('create_task', createBody);
    const taskId = createBody.id;
    const listRes = await (0, node_fetch_1.default)(`${base}/tasks`, { headers: { Authorization: `Bearer ${token}` } });
    const listBody = await listRes.json();
    if (!listRes.ok)
        throw new Error(`List tasks failed: ${JSON.stringify(listBody)}`);
    log('list_tasks', listBody.map((t) => t.id));
    const updateRes = await (0, node_fetch_1.default)(`${base}/tasks/${taskId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ done: true })
    });
    const updateBody = await updateRes.json();
    if (!updateRes.ok)
        throw new Error(`Update task failed: ${JSON.stringify(updateBody)}`);
    log('update_task', { id: updateBody.id, done: updateBody.done });
    const delRes = await (0, node_fetch_1.default)(`${base}/tasks/${taskId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
    });
    if (delRes.status !== 200 && delRes.status !== 204) {
        const delBody = await delRes.text();
        throw new Error(`Delete task failed: ${delBody}`);
    }
    log('delete_task', taskId);
    const listAfterRes = await (0, node_fetch_1.default)(`${base}/tasks`, { headers: { Authorization: `Bearer ${token}` } });
    const listAfter = await listAfterRes.json();
    if (!listAfterRes.ok)
        throw new Error(`List after delete failed: ${JSON.stringify(listAfter)}`);
    log('list_after_delete', listAfter.map((t) => t.id));
    log('status', 'SUCCESS');
}
run().catch(err => {
    console.error('DEMO FLOW ERROR:', err.message);
    process.exit(1);
});
//# sourceMappingURL=demo-flow.js.map