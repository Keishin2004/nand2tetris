/**
 * @file VMTranslator.ts
 * @author Keishin FUKUZAKI
 */

import { close, data, write_init, writeArithmetic, writePushPop } from "./CodeWriter.js";
import { advance, arg1, arg2, commandType, hasMoreLines, parse_init } from "./Parser.js";

const main = async () => {
    console.log('main()');
    if (process.argv.length !== 3) {
        throw new Error(`Usage : node ${process.argv[1]} input.vm`);
    }

    const lines = await parse_init(process.argv[2] as string);

    console.log(lines);

    const output = write_init(process.argv[2] as string);

    let count = 1;
    while (hasMoreLines(lines)) {
        const line = advance(lines);
        if (!line) break;
        console.log(`${count} : ${line}`);
        const type = commandType(line);
        switch (type) {
            case 'C_ARITHMETIC':
                const c_arithmetic = arg1(type, line);
                writeArithmetic(c_arithmetic);
                break;
            case 'C_POP':
                const pop_param1 = arg1(type, line);
                const pop_param2 = arg2(line);
                if (pop_param1) {
                    writePushPop('C_POP', pop_param1, pop_param2);
                }
                break;
            case 'C_PUSH':
                console.log('push');
                const push_param1 = arg1(type, line);
                const push_param2 = arg2(line);
                if (push_param1) {
                    writePushPop('C_PUSH', push_param1, push_param2);
                }
                break;
            case 'C_CALL':
            case 'C_FUNCTION':
            case 'C_GOTO':
            case 'C_IF':
            case 'C_LABEL':
            case 'C_RETURN':
                break;
        }
        lines.shift();
        count++;
    }

    close(output, data);
};

main();