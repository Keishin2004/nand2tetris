/**
 * @file Parser.ts
 * @author Keishin FUKUZAKI
 * @date 2026/3/20
 */

export type Instruction = 'A_INSTRUCTION' | 'C_INSTRUCTION' | 'L_INSTRUCTION';

const init_assembler = (): void => {};

const hasMoreLines = (): boolean => {
  return true;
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
