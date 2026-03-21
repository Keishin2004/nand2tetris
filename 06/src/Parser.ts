/**
 * @file Parser.ts
 * @author Keishin FUKUZAKI
 * @date 2026/3/20
 */

import { readFile } from "fs/promises";

export type Instruction = 'A_INSTRUCTION' | 'C_INSTRUCTION' | 'L_INSTRUCTION';

const init_assembler = async () => {
  console.log("init_assembler()");
  if (process.argv.length !== 3) {
      throw new Error(`Usage : node ${process.argv[1]} input.asm`);
  }
  const read_file = process.argv[2];
  console.log(read_file);
  const content : string = await loadFile(read_file as string);
  const lines : string[] = content.split(/\r?\n/);
  return lines;
};

async function loadFile(file : string) : Promise<string> {
  try {
      return await readFile(file, "utf-8");
  } catch {
      throw new Error(`Don't open file <${file}>`);
  }
}

const hasMoreLines = (lines : string[]): boolean => {
  console.log(`hasMoreLines(${lines})`);
  if (lines.length) {
    return true;
  }else{
    return false;
  }
};

const advance = (lines : string[]): string => {
  console.log(`advance(${lines})`);
  let count = 0;
  while(true){
    count++;
    const line : string | undefined = lines[0];
    if (line === undefined) {
      process.exit();
    }
    console.log(count, lines);
    if (line === "") {
      lines.shift();
      continue;
    } else if (line.indexOf("//") === 0) {
      lines.shift();
      continue;
    } else {
      return line;
    }
  }
};

const instructionType = (inst : string): Instruction => {
  console.log(`instructionType(${inst})`);
  if (inst.indexOf("@") === 0) {
    return "A_INSTRUCTION";
  } else if (inst.indexOf("(") === 0) {
    return "L_INSTRUCTION";
  } else {
    return "C_INSTRUCTION";
  }
};

const symbol = (inst : string): string => {
  console.log(`symbol(${inst})`);
  if (inst.indexOf("(") === 0) {
    return inst.slice(1, -1);
  } else { // @xxx
    return inst.slice(1);
  }
};

const dest = (inst : string): string => {
  console.log(`dest(${inst})`);
  const index_eq = inst.indexOf("=");
  return inst.slice(0, index_eq);
};

const comp = (inst : string): string => {
  console.log(`comp(${inst})`);
  const index_eq = inst.indexOf("=");
  const index_semi = inst.indexOf(";");

  if (index_semi === -1) {
    return inst.slice(index_eq+1);
  } else {
    return inst.slice(index_eq+1, index_semi);
  }
};

const jump = (inst : string): string | null => {
  console.log(`jump(${inst})`);
  const index_semi = inst.indexOf(";");

  if (index_semi === -1) {
    return null;
  } else {
    return inst.slice(index_semi+1);
  }
};

async function test () : Promise<void> {
  const lines : string[] = await init_assembler();
  while (hasMoreLines(lines)) {
    const inst : string = advance(lines);
    console.log(inst);
    const inst_type : Instruction = instructionType(inst);
    console.log(inst_type);
    switch(inst_type){
      case "A_INSTRUCTION" :
      case "L_INSTRUCTION" :
        console.log(symbol(inst));
        break;
      case "C_INSTRUCTION" :
        console.log(`dest : ${dest(inst)}, comp : ${comp(inst)}, jump : ${jump(inst)}`);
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
};
