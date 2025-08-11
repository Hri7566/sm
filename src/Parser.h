#pragma once

#include <iostream>
#include <fstream>

#include "util.h"

class Parser {
public:
    Parser(void);
    ~Parser(void);

    void readFile(const char *path);
    u16 swap16(u16 val);
    u32 swap32(u32 val);
};
