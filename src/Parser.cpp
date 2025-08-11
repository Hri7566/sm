#include "Parser.h"
#include "midi.h"
#include <cstdlib>
#include <cstring>

EXT void thing(const char *stuff) {
    char *t = (char *)malloc(strlen(stuff));

    for (int i = 0; i < strlen(stuff); i++) {
        t[i] = stuff[i] + 1;
    }
}

EXT void parse(const char *path) {
    Parser p;
    p.readFile(path);
}

Parser::Parser(void) {}
Parser::~Parser(void) {}

void Parser::readFile(const char *path) {
    std::ifstream f(path);

    MIDI m;

    while (!f.eof()) {
    }

    f.close();
}

u16 Parser::swap16(u16 val) {
    return (val << 8) | (val >> 8);
}

u32 Parser::swap32(u32 val) {
    return (((val & 0xff) << 24) |
           ((val & 0xff00) << 8) |
           ((val & 0xff0000) >> 8) |
           ((val & 0xff000000) >> 24));
}
