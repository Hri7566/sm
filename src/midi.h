#pragma once

#include <array>
#include "util.h"

typedef struct MIDIHeader {
    std::array<char, 4> id;
    u32 length;
    u16 format;
    u16 tracks;
    u16 smpte;
} MIDIHeader;

typedef struct MIDI {
    MIDIHeader header;
} MIDI;
