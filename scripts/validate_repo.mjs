#!/usr/bin/env node
/**
 * DataTalks.ia — Validador Automático de Specs, Privacidade, Marca e Mídia (Gate 1)
 * Zero dependências externas: roda em qualquer ambiente Node 18+ e no GitHub Actions.
 */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const errors = [];
const warnings = [];

const fail = (msg) => errors.push(msg);
const warn = (msg) => warnings.push(msg);

const walk = (dir, acc = []) => {
  if (!fs.existsSync(dir)) return acc;
  for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
    if (['node_modules', '.git', 'out'].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, acc);
    else acc.push(full);
  }
  return acc;
};

// 1. Brand Gate: tokens.ts + ausência de handles antigos
const tokensPath = path.join(ROOT, 'video/src/theme/tokens.ts');
if (!fs.existsSync(tokensPath)) {
  fail('Arquivo ausente: video/src/theme/tokens.ts');
} else {
  const tokens = fs.readFileSync(tokensPath, 'utf8');
  if (!tokens.includes("name: 'DataTalks.ia'")) {
    fail("Brand Gate: BRAND_IDENTITY.name deve ser 'DataTalks.ia'");
  }
  if (!tokens.includes("handle: '@datatalks.ia'")) {
    fail("Brand Gate: BRAND_IDENTITY.handle deve ser '@datatalks.ia'");
  }
  if (!tokens.includes('Poppins')) {
    fail('Brand Gate: BRAND_IDENTITY.fontFamily deve usar Poppins');
  }
}

const forbiddenHandles = ['@datalks.traduz', '@datalks.ia'];
for (const file of walk(ROOT)) {
  const rel = path.relative(ROOT, file);
  if (rel === 'scripts/validate_repo.mjs' || rel === 'AGENTS.md') continue;
  if (!/\.(md|ts|tsx|json|txt|vtt|py)$/.test(file)) continue;
  const text = fs.readFileSync(file, 'utf8');
  for (const bad of forbiddenHandles) {
    if (text.includes(bad)) {
      fail(`Brand Gate: handle antigo "${bad}" encontrado em ${rel}`);
    }
  }
}

// 2. Specs obrigatórias presentes
const requiredDocs = [
  'AGENTS.md',
  'specs/video-spec.md',
  'specs/episode-data.schema.json',
  'docs/regras-roteiro.md',
];
for (const rel of requiredDocs) {
  if (!fs.existsSync(path.join(ROOT, rel))) {
    fail(`Spec obrigatória ausente: ${rel}`);
  }
}

// 3. Validação de cada episódio em seasons/s*/ep*/data.json
const cpfRegex = /\b\d{3}\.\d{3}\.\d{3}-\d{2}\b/;
const piiKeys = new Set(['nome', 'cpf', 'matricula', 'servidor', 'funcionario']);

const checkPiiDeep = (obj, fileRel, trail = '') => {
  if (Array.isArray(obj)) {
    obj.forEach((v, i) => checkPiiDeep(v, fileRel, `${trail}[${i}]`));
    return;
  }
  if (obj && typeof obj === 'object') {
    for (const [k, v] of Object.entries(obj)) {
      if (piiKeys.has(k.toLowerCase())) {
        fail(`Privacy Gate: chave proibida "${k}" em ${fileRel} (${trail || 'root'})`);
      }
      checkPiiDeep(v, fileRel, trail ? `${trail}.${k}` : k);
    }
    return;
  }
  if (typeof obj === 'string' && cpfRegex.test(obj)) {
    fail(`Privacy Gate: possível CPF detectado em ${fileRel} (${trail})`);
  }
};

const dataFiles = walk(path.join(ROOT, 'seasons')).filter((f) => path.basename(f) === 'data.json');
if (dataFiles.length === 0) {
  fail('Nenhum data.json encontrado em seasons/');
}

for (const dataPath of dataFiles) {
  const rel = path.relative(ROOT, dataPath);
  const epDir = path.dirname(dataPath);
  let data;
  try {
    data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
  } catch (err) {
    fail(`JSON inválido em ${rel}: ${err.message}`);
    continue;
  }

  // Campos obrigatórios do schema
  for (const field of ['id', 'episodeLabel', 'title', 'question', 'durationSeconds', 'durationInFrames', 'source', 'metrics', 'captions']) {
    if (data[field] === undefined || data[field] === null) {
      fail(`Schema: campo obrigatório "${field}" ausente em ${rel}`);
    }
  }

  if (typeof data.id === 'string' && !/^ep[0-9]{2}-[a-z0-9-]+$/.test(data.id)) {
    fail(`Schema: id "${data.id}" inválido em ${rel} (esperado epXX-slug)`);
  }

  // Sincronia de duração @ 30fps
  const expectedFrames = Math.round(data.durationSeconds * 30);
  if (Math.abs(data.durationInFrames - expectedFrames) > 1) {
    fail(`Timing: durationInFrames (${data.durationInFrames}) difere de Math.round(durationSeconds * 30) (${expectedFrames}) em ${rel}`);
  }
  if (data.durationSeconds < 25 || data.durationSeconds > 120) {
    warn(`Duração fora do alvo ideal (25–120s): ${data.durationSeconds}s em ${rel}`);
  }

  // Validação de legendas (ordem, sem overlap, dentro da duração)
  if (Array.isArray(data.captions)) {
    let prevEnd = -1;
    data.captions.forEach((c, idx) => {
      if (typeof c.start !== 'number' || typeof c.end !== 'number' || typeof c.text !== 'string') {
        fail(`Caption #${idx + 1} malformada em ${rel}`);
        return;
      }
      if (c.end <= c.start) {
        fail(`Caption #${idx + 1} com end <= start em ${rel}`);
      }
      if (c.start < prevEnd - 0.01) {
        fail(`Caption #${idx + 1} sobrepõe a anterior (${c.start}s < ${prevEnd}s) em ${rel}`);
      }
      if (c.end > data.durationSeconds + 0.25) {
        fail(`Caption #${idx + 1} excede a duração total (${c.end}s > ${data.durationSeconds}s) em ${rel}`);
      }
      prevEnd = c.end;
    });
  }

  // Privacy Gate
  checkPiiDeep(data, rel);

  // Arquivos obrigatórios do episódio
  for (const needed of ['README.md', 'roteiro.md', 'subtitles/narration.txt', 'subtitles/narration.vtt']) {
    if (!fs.existsSync(path.join(epDir, needed))) {
      fail(`Arquivo de episódio ausente: ${path.relative(ROOT, path.join(epDir, needed))}`);
    }
  }

  // Privacy Gate nas legendas
  const narTxt = path.join(epDir, 'subtitles/narration.txt');
  if (fs.existsSync(narTxt)) {
    const txt = fs.readFileSync(narTxt, 'utf8');
    if (cpfRegex.test(txt)) {
      fail(`Privacy Gate: possível CPF em ${path.relative(ROOT, narTxt)}`);
    }
  }

  // Mídia correspondente em video/public/episodes/sXX-epXX/
  const seasonFolder = path.basename(path.dirname(epDir));
  const sMatch = seasonFolder.match(/^(s\d{2})/);
  const eMatch = path.basename(epDir).match(/^(ep\d{2})/);
  if (sMatch && eMatch) {
    const mediaDir = path.join(ROOT, 'video/public/episodes', `${sMatch[1]}-${eMatch[1]}`);
    if (!fs.existsSync(path.join(mediaDir, 'narration.mp3'))) {
      fail(`Mídia ausente: ${path.relative(ROOT, path.join(mediaDir, 'narration.mp3'))}`);
    }
  }
}

console.log(`=== DataTalks.ia Gate 1 Validator ===`);
console.log(`Episódios validados: ${dataFiles.length}`);
if (warnings.length > 0) {
  console.log(`\nAvisos (${warnings.length}):`);
  for (const w of warnings) console.log(`  [WARN] ${w}`);
}
if (errors.length > 0) {
  console.error(`\nErros (${errors.length}):`);
  for (const e of errors) console.error(`  [FAIL] ${e}`);
  process.exit(1);
}
console.log('VERDICT: PASS (0 erros)');
