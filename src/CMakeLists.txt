# CMakeList.txt : CMake project for sm, include source and define
# project specific logic here.
#

# Add source to this project's executable.
#add_executable (sm "Parser.cpp" "Parser.h")
add_library (sm SHARED "Parser.cpp" "Parser.h" "util.h" "midi.h")

target_compile_features(sm PRIVATE cxx_std_17)

#configure_file("config.txt" ${CMAKE_RUNTIME_OUTPUT_DIRECTORY}/config.txt)

target_link_libraries(sm)
