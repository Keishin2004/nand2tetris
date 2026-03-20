/**
 * @file Parser.ts
 * @author Keishin FUKUZAKI
 * @date 2026/3/20
 */

import { readFile } from "fs/promises";

export type Instruction = 'A_INSTRUCTION' | 'C_INSTRUCTION' | 'L_INSTRUCTION';

const init_assembler = async () => {
    if (process.argv.length !== 3) {
        throw new Error(`Usage : node ${process.argv[1]} input.asm`);
    }
    const read_file = process.argv[2];
    console.log(read_file);
    const content : string = await loadFile(read_file as string);
    const lines : string[] = content.split(/\r?\n/);
    console.log(lines);
    return lines;
};

init_assembler();

async function loadFile(file : string) : Promise<string> {
    try {
        return await readFile(file, "utf-8");
    } catch {
        throw new Error(`Don't open file <${file}>`);
    }
}

const hasMoreLines = (lines : string[], current : number): boolean => {
  if (current <= lines.length){
    return true;
  }else{
    return false;
  }
};

const advance = (): void => {};

const instructionType = (): Instruction => {
  return 'A_INSTRUCTION';
};

const symbol = (): string => {
  return '';
};

const dest = (): string => {
  return '';
};

const comp = (): string => {
  return '';
};

const jump = (): string => {
  return '';
};

const end_assembler = () : void =>{

};

export {
  init_assembler,
  hasMoreLines,
  advance,
  instructionType,
  symbol,
  dest,
  comp,
  jump,
  end_assembler,
};
