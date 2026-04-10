/**
 * @file Parser.ts
 * @author Keishin FUKUZAKI
 */

import { readFile } from "fs/promises";
import type { segmentType } from "./CodeWriter.js";

export type commandT = 'C_ARITHMETIC' | 'C_PUSH' | 'C_POP' | 'C_LABEL' | 'C_GOTO' | 'C_IF' | 'C_FUNCTION' | 'C_RETURN' | 'C_CALL';

const commandDir: Record<string, commandT> = {
  'add' : 'C_ARITHMETIC',
  'sub' : 'C_ARITHMETIC',
  'neg' : 'C_ARITHMETIC',
  'eq' : 'C_ARITHMETIC',
  'gt' : 'C_ARITHMETIC',
  'lt' : 'C_ARITHMETIC',
  'and' : 'C_ARITHMETIC',
  'or' : 'C_ARITHMETIC',
  'not' : 'C_ARITHMETIC',
  'push' : 'C_PUSH',
  'pop' : 'C_POP',
  'label' : 'C_LABEL',
  'goto' : 'C_GOTO',
  'if-goto' : 'C_IF',
  'function' : 'C_FUNCTION',
  'return' : 'C_RETURN',
  'call' : 'C_CALL',
};

/**
 * @function parse_init()
 * @param[in] 入力ファイル
 * @return ファイルの中身の配列（列ごと）
 * @detail 入力ファイルを開いて, パースを行う準備をする
 */
const parse_init = async (filename: string) => {
  const content: string = await loadFile(filename as string);
  const lines: string[] = content.split(/\r?\n/);
  return lines;
};

async function loadFile(file: string): Promise<string> {
  try {
    return await readFile(file, 'utf-8');
  } catch {
    throw new Error(`Don't open file <${file}>`);
  }
};


/**
 * @function hasMoreLines()
 * @return boolean
 * @detail 入力がさらにあればtrue, それ以外はfalseを返す関数
 */
const hasMoreLines = (lines: string[]): boolean => {
  return lines.length ? true : false;
};

/**
 * @function advance()
 * @detail 入力から次のコマンドを読み取り, それを現在のコマンドとする関数. hasMoreLines() === trueのときのみ呼び出される.
 */
const advance = (lines: string[]): string => {
  while (true) {
    const line: string | undefined = lines[0];
    if (line === undefined) {
      return '';
    }
    if (line === '') {
      lines.shift();
      continue;
    } else if (line.indexOf('//') === 0) {
      lines.shift();
      continue;
    } else {
      return line;
    }
  }
};

/**
 * @function commandType()
 * @param[in] 現在のコマンド
 * @return C_ARITHMETIC, C_PUSH, C_POP, C_LABEL, C_GOTO, C_IF, C_FUNCTION, C_RETURN, C_CALL（定数）
 * @detail 現在のコマンドの種類を返す関数. 算術/論理コマンドにはC_ARITHMETICが返される.
 */
const commandType = (command: string): commandT | '' => {
  const cm = command.split(' ');
  let i = 0;

  while (cm[i] === '' || cm[i] === ' ') {
    i++;
  }

  const index = cm[i];
  
  if (!index) {
    return '';
  } else {
    if (!commandDir[index]) {
      return '';
    } else {
      return commandDir[index];
    }
  }
};

/**
 * @function arg1()
 * @param[in] type コマンドのタイプ, command コマンド
 * @return string
 * @detail 現在のコマンドの最初の引数が返される. C_ARITHMETICであれば, コマンド自体（add, subなど）が返される. C_RETURNの場合は呼び出されない.
 */
const arg1 = (type: commandT, command: string): segmentType | '' => {
  console.log(`arg1(${type}, ${command})`);
  if (type === 'C_ARITHMETIC') {
    const cm = command.split(' ');
    let i = 0;
    while (cm[i] === '' || cm[i] === ' ') { console.log(cm[i]); i++; }
    return cm[i] ? cm[i] as segmentType : '';
  } else {
    const arg_list = command.split(' ');
    let i = 0, cnt = 0;
    while (cnt !== 1) {
      while (arg_list[i] === '' || arg_list[i] === ' ') { i++; }
      cnt++; i++;
    }
    return arg_list[i] ? arg_list[i] as segmentType : '';
  }
};

/**
 * @function arg2()
 * @param[in] command 現在のコマンド
 * @return number
 * @detail 現在のコマンドの2番目の引数が返される. C_PUSH, C_POP, C_FUNCTION, C_CALLの場合のみ呼び出される.
 */
const arg2 = (command: string): number => {
  console.log(`arg2(${command})`);
  const arg_list = command.split(' ');
  let i = 0, cnt = 0;
  while (cnt !== 2) {
    while (arg_list[i] === '' || arg_list[i] === ' ') { i++; }
    cnt++; i++;
  }

  return arg_list[i] ? Number(arg_list[i] as string) : 0;
};

export { parse_init, hasMoreLines, advance, commandType, arg1, arg2 };