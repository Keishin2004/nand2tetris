/**
 * @file Code.ts
 * @author Keishin FUKUZAKI
 */

import type { compStr, destStr, jumpStr } from './Parser';

type dest_bin = '000' | '001' | '010' | '011' | '100' | '101' | '110' | '111';
type comp_bin =
  | '0101010'
  | '0111111'
  | '0111010'
  | '0001100'
  | '0110000'
  | '0001101'
  | '0110001'
  | '0001111'
  | '0110011'
  | '0011111'
  | '0110111'
  | '0001110'
  | '0110010'
  | '0000010'
  | '0010011'
  | '0000111'
  | '0000000'
  | '0010101'
  | '1110000'
  | '1110001'
  | '1110011'
  | '1110111'
  | '1110010'
  | '1000010'
  | '1010011'
  | '1000111'
  | '1000000'
  | '1010101';
type jump_bin = '000' | '001' | '010' | '011' | '100' | '101' | '110' | '111';

const dest_s2b: Record<destStr, dest_bin> = {
  null: '000',
  M: '001',
  D: '010',
  DM: '011',
  MD: '011',
  A: '100',
  AM: '101',
  MA: '101',
  AD: '110',
  DA: '110',
  ADM: '111',
  AMD: '111',
  DAM: '111',
  DMA: '111',
  MAD: '111',
  MDA: '111',
};
const comp_s2b: Record<compStr, comp_bin> = {
  '0': '0101010',
  '1': '0111111',
  '-1': '0111010',
  D: '0001100',
  A: '0110000',
  '!D': '0001101',
  '!A': '0110001',
  '-D': '0001111',
  '-A': '0110011',
  'D+1': '0011111',
  'A+1': '0110111',
  'D-1': '0001110',
  'A-1': '0110010',
  'D+A': '0000010',
  'D-A': '0010011',
  'A-D': '0000111',
  'D&A': '0000000',
  'D|A': '0010101',
  M: '1110000',
  '!M': '1110001',
  '-M': '1110011',
  'M+1': '1110111',
  'M-1': '1110010',
  'D+M': '1000010',
  'D-M': '1010011',
  'M-D': '1000111',
  'D&M': '1000000',
  'D|M': '1010101',
};
const jump_s2b: Record<jumpStr, jump_bin> = {
  null: '000',
  JGT: '001',
  JEQ: '010',
  JGE: '011',
  JLT: '100',
  JNE: '101',
  JLE: '110',
  JMP: '111',
};

const dest_code = (dest: destStr): dest_bin => {
  return dest_s2b[dest];
};

const comp_code = (comp: compStr): comp_bin => {
  return comp_s2b[comp];
};

const jump_code = (jump: jumpStr): jump_bin => {
  return jump_s2b[jump];
};

export { dest_code, comp_code, jump_code };
