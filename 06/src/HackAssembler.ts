/**
 * @file HackAssembler.ts
 * @author Keishin FUKUZAKI
 */

import { promises } from 'fs';
import {
  advance,
  comp,
  dest,
  hasMoreLines,
  init_assembler,
  instructionType,
  jump,
  symbol,
  type Instruction,
} from './Parser.js';
import { comp_code, dest_code, jump_code } from './Code.js';
import {
  addEntry,
  contains,
  getAddress,
  init_table,
  type TableType,
} from './SymbolTable.js';

async function main(): Promise<void> {
  const lines: string[] = await init_assembler();
  const table_lines: string[] = await init_assembler();

  let table: TableType = init_table();

  let count: number = 16;
  let linenum: number = 0;

  while (hasMoreLines(table_lines)) {
    const inst: string = advance(table_lines);
    if (inst === '') {
      break;
    }
    const inst_type: Instruction = instructionType(inst);
    if (inst_type === 'L_INSTRUCTION') {
      const symbol_A: string = symbol(inst);
      if (isNaN(Number(symbol_A))) {
        table = addEntry(symbol_A, linenum, table);
      }
      linenum--;
    }
    table_lines.shift();
    linenum++;
  }

  // console.log(table);

  let data: string = '';
  while (hasMoreLines(lines)) {
    const inst: string = advance(lines);
    if (inst === '') {
      break;
    }
    // console.log(`advence() -> "${inst}"`);
    const inst_type: Instruction = instructionType(inst);
    // console.log(inst_type);
    switch (inst_type) {
      case 'A_INSTRUCTION':
        const symbol_A: string = symbol(inst);
        if (isNaN(Number(symbol_A)) && !contains(symbol_A, table)) {
          table = addEntry(symbol_A, count, table);
          count += 1;
        }
        if (contains(symbol_A, table)) {
          data += Number(getAddress(symbol_A, table))
            .toString(2)
            .padStart(16, '0');
        } else {
          data += Number(symbol(inst)).toString(2).padStart(16, '0');
        }
        data += '\n';
        break;
      case 'L_INSTRUCTION':
        // data += Number(symbol(inst)).toString(2).padStart(16, '0');
        break;
      case 'C_INSTRUCTION':
        const dest_i = dest(inst);
        const comp_i = comp(inst);
        const jump_i = jump(inst);

        // console.log(`${dest_i} = ${comp_i} ; ${jump_i}`);

        if (comp_i === null && dest_i !== null && jump_i !== null) {
          throw new Error('Syntac Error');
        }
        data += '111';
        if (comp_i !== null) {
          data += comp_code(comp_i);
        }
        if (dest_i !== null) {
          data += dest_code(dest_i);
        }
        if (jump_i !== null) {
          data += jump_code(jump_i);
        }
        data += '\n';
        break;
    }
    lines.shift();
  }
  const extension_index = process.argv[2]?.indexOf('.asm');
  const filename = process.argv[2]?.slice(0, extension_index);
  writeBiFile(filename as string, data);

  // console.log('Finish!');
}

async function writeBiFile(filename: string, data: string) {
  // console.log("writeBiFile()");
  const hackName: string = filename + '.hack';
  // console.log(hackName);
  // console.log(data);
  await promises.writeFile(hackName, data, { encoding: 'utf-8' });
}

main();
