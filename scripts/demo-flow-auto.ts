import { spawn } from 'child_process';
import fetch from 'node-fetch';
import path from 'path';

async function sleep(ms:number){return new Promise(r=>setTimeout(r,ms));}

async function serverReady(base:string, timeout=20000){
  const start=Date.now();
  while(Date.now()-start<timeout){
    try{const r=await fetch(base);if(r.ok) return true;}catch{}
    await sleep(500);
  }
  return false;
}

async function main(){
  const base=process.env.BASE_URL||'http://localhost:3001';
  let child: ReturnType<typeof spawn> | undefined;
  if(!(await serverReady(base,2000))){
    child=spawn('npm', ['run','start:dev'], {cwd:path.join(__dirname,'..'),stdio:'inherit',shell:true});
    const ok=await serverReady(base,20000);
    if(!ok) throw new Error('Servidor no levantó en tiempo');
  }
  // Reutiliza demo-flow existente
  const runner=spawn('npm',['run','demo-flow'],{cwd:path.join(__dirname,'..'),stdio:'inherit',shell:true});
  runner.on('exit', code=>{
    if(child){ child.kill(); }
    process.exit(code ?? 1);
  });
}

main().catch(e=>{console.error(e);process.exit(1);});
