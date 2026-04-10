/**
 * @file CodeWriter.ts
 * @author Keishin FUKUZAKI
 */

import { promises } from "fs";

//! 書き込み用データバッファ
let data = '';

//! ループラベル用カウンタ
let label_cnt = 0;

export type segmentType = 'argument' | 'local' | 'static' | 'constant' | 'this' | 'that' | 'pointer' | 'temp';

type segmentAsm = 'SP' | 'LCL' | 'ARG' | 'THIS' | 'THAT' | 'TEMP' | '';

const segment = ['argument', 'local', 'static', 'constant', 'this', 'that', 'pointer', 'temp'];

const segment2asm = {
    'local' : 'LCL',
    'argument' : 'ARG',
    'this' : 'THIS',
    'that' : 'THAT',
    'temp' : 'TEMP',
};

let static_cnt = 16;

/**
 * @function write_init()
 * @param[in] 入力ファイル名
 * @return 出力ファイル名
 * @detail 入力ファイル名から出力ファイル名を生成する
 */
const write_init = (input_file: string): string => {
    const extension_index = input_file.indexOf('.vm');
    const output_file = input_file.slice(0, extension_index);
    return output_file + '.asm';
};

/**
 * @function writeArithmetic()
 * @param[in] command: string
 * @detail 算術論理コマンドのcommandに対応するアセンブリコードを出力ファイルに書き込む.
 */
const writeArithmetic = (command: string) => {
    switch (command) {
        case 'add':
            data += '// add\n';
            const asm_add = '@SP\nAM=M-1\nD=M\n@R13\nM=D\n@SP\nAM=M-1\nD=M\n@R13\nD=D+M\n@SP\nA=M\nM=D\n@SP\nM=M+1\n';
            data += asm_add;
            break;
        case 'sub':
            data += '// sub\n';
            const asm_sub = '@SP\nAM=M-1\nD=M\n@R13\nM=D\n@SP\nAM=M-1\nD=M\n@R13\nD=D-M\n@SP\nA=M\nM=D\n@SP\nM=M+1\n';
            data += asm_sub;
            break;
        case 'neg':
            data += '// neg\n';
            const asm_neg = '@SP\nAM=M-1\nM=-M\n@SP\nM=M+1\n';
            data += asm_neg;
            break;
        case 'eq':
            data += '// eq\n';
            const asm_eq = `@SP\nAM=M-1\nD=M\n@R13\nM=D\n@SP\nAM=M-1\nD=M\n@R13\nD=D-M\n@LOOP${label_cnt}\nD;JEQ\n@0\nD=A\n@LOOP${label_cnt+1}\n0;JMP\n(LOOP${label_cnt})\n@0\nD=A\nD=!D\n(LOOP${label_cnt+1})\n@SP\nA=M\nM=D\n@SP\nM=M+1\n`;
            label_cnt += 2;
            data += asm_eq;
            break;
        case 'gt':
            data += '// gt\n';
            const asm_gt = `@SP\nAM=M-1\nD=M\n@R13\nM=D\n@SP\nAM=M-1\nD=M\n@R13\nD=D-M\n@LOOP${label_cnt}\nD;JGT\n@0\nD=A\n@LOOP${label_cnt+1}\n0;JMP\n(LOOP${label_cnt})\n@0\nD=A\nD=!D\n(LOOP${label_cnt+1})\n@SP\nA=M\nM=D\n@SP\nM=M+1\n`;
            label_cnt += 2;
            data += asm_gt;
            break;
        case 'lt':
            data += '// lt\n';
            const asm_lt = `@SP\nAM=M-1\nD=M\n@R13\nM=D\n@SP\nAM=M-1\nD=M\n@R13\nD=D-M\n@LOOP${label_cnt}\nD;JLT\n@0\nD=A\n@LOOP${label_cnt+1}\n0;JMP\n(LOOP${label_cnt})\n@0\nD=A\nD=!D\n(LOOP${label_cnt+1})\n@SP\nA=M\nM=D\n@SP\nM=M+1\n`;
            label_cnt += 2;
            data += asm_lt;
            break;
        case 'and':
            data += '// and\n';
            const asm_and = '@SP\nAM=M-1\nD=M\n@R13\nM=D\n@SP\nAM=M-1\nD=M\n@R13\nD=D&M\n@SP\nA=M\nM=D\n@SP\nM=M+1\n';
            data += asm_and;
            break;
        case 'or':
            data += '// or\n';
            const asm_or = '@SP\nAM=M-1\nD=M\n@R13\nM=D\n@SP\nAM=M-1\nD=M\n@R13\nD=D|M\n@SP\nA=M\nM=D\n@SP\nM=M+1\n';
            data += asm_or;
            break;
        case 'not':
            data += '// not\n';
            const asm_not = '@SP\nAM=M-1\nM=!M\n@SP\nM=M+1\n';
            data += asm_not;
            break;
        default: break;
    }
};

/**
 * @function writePushPop()
 * @param[in] command: C_PUSH | C_POP, segment: string, index: number
 * @detail pushまたはpopのcommandに対応するアセンブリコードを出力ファイルに書き込む.
 */
const writePushPop = (command: 'C_PUSH' | 'C_POP', segment: segmentType, index: number) => {
    switch (command) {
        case 'C_POP':
            data += `// pop ${segment} ${index}\n`;
            // const asm_pop = `@SP\nAM=M-1\nD=M\n@R14\nM=D\n @${index}\nD=A\n@R14\nM=D\n@${segment}\nD=A\n@R14\nAM=D+M \n@R14\nD=M\n@R13\nA=M\nM=D\n`;
            const asm_pop = `@SP\nAM=M-1\nD=M\n@R14\nM=D\n${changeSegment(segment, index)}\n@R14\nD=M\n@R13\nA=M\nM=D\n`;
            data += asm_pop;
            break;
        case 'C_PUSH':
            data += `// push ${segment} ${index}\n`;
            // const asm_push = `@${index}\nD=A\n@R13\nM=D\n@${segment}\nD=A\n@R13\nAM=D+M\nD=M \n@SP\nM=D\n@SP\nM=M+1\n`;
            const asm_push = `${changeSegment(segment, index)}\n@SP\nA=M\nM=D\n@SP\nM=M+1\n`;
            data += asm_push;
            break;
        default:
            break;
    }
};

const changeSegment = (segment: segmentType, index: number): string => {
    switch (segment) {
        case 'local':
        case 'argument':
        case 'this':
        case 'that':
            return `@${index}\nD=A\n@R13\nM=D\n@${segment2asm[segment]}\nD=M\n@R13\nAM=D+M\nD=M`;
            break;
        case 'pointer':
            if (index === 0) {
                return `@THIS\nD=A\n@R13\nM=D\n@THIS\nD=M`;
            } else {
                return `@THAT\nD=A\n@R13\nM=D\n@THAT\nD=M`;
            }
            break;
        case 'temp':
            return `@${index}\nD=A\n@R13\nM=D\n@5\nD=A\n@R13\nAM=D+M\nD=M`;
            break;
        case 'constant':
            return `@${index}\nD=A`;
            break;
        case 'static':
            const head_index = process.argv[2]?.indexOf('.vm');
            const head = process.argv[2]?.slice(0, head_index);
            const head_list = head?.split('/');
            console.log(head_list);
            if (head_list) {
                const i = head_list.length - 1;
                return `@${head_list[i] + String(index)}\nD=M\n@R13\nM=D`;
            } else {
                return `@${head + String(index)}\nD=M\n@R13\nM=D`;
            }
            break;
        default:
            return '';
    }
}

/**
 * @function close()
 * @detail 出力ファイルを閉じる.
 */
const close = async (filename: string, data: string) => {
    console.log(`close(${filename}, ${data})`);
    data += '(END)\n@END\n0;JMP\n';
    await promises.writeFile(filename, data, { encoding: 'utf-8' });
}

export { data, segment, write_init, writeArithmetic, writePushPop, close };