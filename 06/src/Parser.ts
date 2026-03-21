/**
 * @file Parser.ts
 * @author Keishin FUKUZAKI
 * @date 2026/3/20
 */

import { readFile } from 'fs/promises';

export type Instruction = 'A_INSTRUCTION' | 'C_INSTRUCTION' | 'L_INSTRUCTION';

const init_assembler = async () => {
  console.log('init_assembler()');
  if (process.argv.length !== 3) {
    throw new Error(`Usage : node ${process.argv[1]} input.asm`);
  }
  const read_file = process.argv[2];
  console.log(read_file);
  const content: string = await loadFile(read_file as string);
  const lines: string[] = content.split(/\r?\n/);
  return lines;
};

async function loadFile(file: string): Promise<string> {
  try {
    return await readFile(file, 'utf-8');
  } catch {
    throw new Error(`Don't open file <${file}>`);
  }
}

const hasMoreLines = (lines: string[]): boolean => {
  console.log(`hasMoreLines(${lines})`);
  if (lines.length) {
    return true;
  } else {
    return false;
  }
};

const advance = (lines: string[]): string => {
  console.log(`advance(${lines})`);
  let count = 0;
  while (true) {
    count++;
    const line: string | undefined = lines[0];
    if (line === undefined) {
      process.exit();
    }
    console.log(count, lines);
    if (line === '') {
      lines.shift();
      continue;
    } else if (line.indexOf('//') === 0) {
      lines.shift();
      continue;
    } else {
      const delete_space: string = line.replace(/\s+/g, '');
      return line;
    }
  }
};

const instructionType = (inst: string): Instruction => {
  console.log(`instructionType(${inst})`);
  if (inst.indexOf('@') === 0) {
    return 'A_INSTRUCTION';
  } else if (inst.indexOf('(') === 0) {
    return 'L_INSTRUCTION';
  } else {
    return 'C_INSTRUCTION';
  }
};

const symbol = (inst: string): string => {
  console.log(`symbol(${inst})`);
  if (inst.indexOf('(') === 0) {
    return inst.slice(1, -1);
  } else {
    // @xxx
    return inst.slice(1);
  }
};

export type destStr = 'null' | 'M' | 'D' | 'DM' | 'A' | 'AM' | 'AD' | 'ADM';
export type compStr =
  | '0'
  | '1'
  | '-1'
  | 'D'
  | 'A'
  | '!D'
  | '!A'
  | '-D'
  | '-A'
  | 'D+1'
  | 'A+1'
  | 'D-1'
  | 'A-1'
  | 'D+A'
  | 'D-A'
  | 'A-D'
  | 'D&A'
  | 'D|A'
  | 'M'
  | '!M'
  | '-M'
  | 'M+1'
  | 'M-1'
  | 'D+M'
  | 'D-M'
  | 'M-D'
  | 'D&M'
  | 'D|M';
export type jumpStr =
  | 'null'
  | 'JGT'
  | 'JEQ'
  | 'JGE'
  | 'JLT'
  | 'JNE'
  | 'JLE'
  | 'JMP';

const destValues: destStr[] = ['null', 'M', 'D', 'DM', 'A', 'AM', 'AD', 'ADM'];
const compValues: compStr[] = [
  '0',
  '1',
  '-1',
  'D',
  'A',
  '!D',
  '!A',
  '-D',
  '-A',
  'D+1',
  'A+1',
  'D-1',
  'A-1',
  'D+A',
  'D-A',
  'A-D',
  'D&A',
  'D|A',
  'M',
  '!M',
  '-M',
  'M+1',
  'M-1',
  'D+M',
  'D-A',
  'M-D',
  'D&M',
  'D|M',
];
const jumpValues: jumpStr[] = [
  'null',
  'JGT',
  'JEQ',
  'JGE',
  'JLT',
  'JNE',
  'JLE',
  'JMP',
];

const dest = (inst: string): destStr | null => {
  console.log(`dest(${inst})`);
  const index_eq = inst.indexOf('=');
  const dest: destStr = inst.slice(0, index_eq) as destStr;
  return destValues.includes(dest) ? dest : null;
};

const comp = (inst: string): compStr | null => {
  console.log(`comp(${inst})`);
  const index_eq = inst.indexOf('=');
  const index_semi = inst.indexOf(';');

  if (index_semi === -1) {
    const comp: compStr = inst.slice(index_eq + 1) as compStr;
    return compValues.includes(comp) ? comp : null;
  } else {
    const comp: compStr = inst.slice(index_eq + 1, index_semi) as compStr;
    return compValues.includes(comp) ? comp : null;
  }
};

const jump = (inst: string): jumpStr | null => {
  console.log(`jump(${inst})`);
  const index_semi = inst.indexOf(';');

  if (index_semi === -1) {
    return null;
  } else {
    const jump: jumpStr = inst.slice(index_semi + 1) as jumpStr;
    return jumpValues.includes(jump) ? jump : null;
  }
};

async function test(): Promise<void> {
  const lines: string[] = await init_assembler();
  while (hasMoreLines(lines)) {
    const inst: string = advance(lines);
    console.log(inst);
    const inst_type: Instruction = instructionType(inst);
    console.log(inst_type);
    switch (inst_type) {
      case 'A_INSTRUCTION':
      case 'L_INSTRUCTION':
        console.log(symbol(inst));
        break;
      case 'C_INSTRUCTION':
        console.log(
          `dest : ${dest(inst)}, comp : ${comp(inst)}, jump : ${jump(inst)}`,
        );
        break;
    }
    lines.shift();
  }
}

test();

export {
  init_assembler,
  hasMoreLines,
  advance,
  instructionType,
  symbol,
  dest,
  comp,
  jump,
  destValues,
  compValues,
  jumpValues,
};
