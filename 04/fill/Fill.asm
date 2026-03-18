// This file is part of www.nand2tetris.org
// and the book "The Elements of Computing Systems"
// by Nisan and Schocken, MIT Press.
// File name: projects/4/Fill.asm

// Runs an infinite loop that listens to the keyboard input. 
// When a key is pressed (any key), the program blackens the screen,
// i.e. writes "black" in every pixel. When no key is pressed, 
// the screen should be cleared.

//// Replace this comment with your code.
    @8192
    D=A
    @R0
    M=D
    @color
    M=0
(LOOP)
    @color
    D=M
    @R1
    M=D
    @KBD
    D=M
    @WHITE
    D;JEQ
    @color
    M=-1
    @CHECK
    0;JMP
(WHITE)
    @color
    M=0
(CHECK)
    @R1
    D=M
    @color
    D=D-M
    @NOT_FILL
    D;JEQ
(FILL)
    @SCREEN
    D=A
    @address
    M=D
    @i
    M=0
(LOOP1)
    @color
    D=M
    @address
    A=M
    M=D
    @address
    M=M+1
    @i
    M=M+1
    @i
    D=M
    @R0
    D=D-M
    @LOOP1
    D;JLT
(NOT_FILL)
    @LOOP
    0;JMP