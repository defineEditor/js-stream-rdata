{
  "variables": {
    "target_platform%": "<!(node scripts/gyp.mjs target-platform)",
    "node_import_lib%": "<!(node scripts/gyp.mjs node-lib)",
    "iconv_include_dir%": "<!(node scripts/gyp.mjs iconv-include)",
    "iconv_lib_path%": "<!(node scripts/gyp.mjs iconv-lib)",
    "iconv_x64_lib%": "<!(node scripts/gyp.mjs iconv-x64)",
    "iconv_ia32_lib%": "<!(node scripts/gyp.mjs iconv-ia32)"
  },
  "targets": [
    {
      "target_name": "librdata_binding",
      "sources": [
        "src/binding/librdata_bindings.cc",
        "src/binding/librdata/src/CKHashTable.c",
        "src/binding/librdata/src/rdata_bits.c",
        "src/binding/librdata/src/rdata_error.c",
        "src/binding/librdata/src/rdata_io_unistd.c",
        "src/binding/librdata/src/rdata_parser.c",
        "src/binding/librdata/src/rdata_read.c",
        "src/binding/librdata/src/rdata_write.c"
      ],
      "include_dirs": [
        "<!@(node -p \"require('node-addon-api').include\")",
        "src/binding/librdata/src"
      ],
      "libraries": [
        "-lbz2",
        "-llzma",
        "-lz"
      ],
      "dependencies": [
        "<!(node -p \"require('node-addon-api').gyp\")"
      ],
      "cflags!": ["-fno-exceptions"],
      "cflags_cc!": ["-fno-exceptions"],
      "defines": [
        "NAPI_DISABLE_CPP_EXCEPTIONS",
        "HAVE_APPLE_COMPRESSION=0",
        "HAVE_BZIP2=1",
        "HAVE_LZMA=1",
        "HAVE_ZLIB=1"
      ],
      "conditions": [
        ["target_platform=='win32'", {
          "defines": [
            "NAPI_DISABLE_CPP_EXCEPTIONS",
            "HAVE_APPLE_COMPRESSION=0",
            "HAVE_BZIP2=0",
            "HAVE_LZMA=0",
            "HAVE_ZLIB=0",
            "LIBICONV_STATIC"
          ],
          "libraries": [],
          "include_dirs": [
            "<(iconv_include_dir)"
          ],
          "ldflags": [
            "-static-libgcc",
            "-static-libstdc++"
          ],
          "ldflags!": [
            "-rdynamic"
          ],
          "conditions": [
            ["node_import_lib!=''", {
              "link_settings": {
                "libraries": [
                  "<(node_import_lib)"
                ]
              }
            }],
            ["node_import_lib==''", {
              "link_settings": {
                "libraries": [
                  "<(node_lib_file)"
                ]
              }
            }],
            ["iconv_lib_path!=''", {
              "link_settings": {
                "libraries": [
                  "<(iconv_lib_path)"
                ]
              }
            }],
            ["iconv_lib_path=='' and target_arch=='ia32'", {
              "link_settings": {
                "libraries": [
                  "<(iconv_ia32_lib)"
                ]
              }
            }],
            ["iconv_lib_path=='' and target_arch=='x64'", {
              "link_settings": {
                "libraries": [
                  "<(iconv_x64_lib)"
                ]
              }
            }]
          ],
          "msvs_settings": {
            "VCCLCompilerTool": {
              "ExceptionHandling": 1
            }
          }
        }],
        ["target_platform=='darwin'", {
          "xcode_settings": {
            "GCC_ENABLE_CPP_EXCEPTIONS": "YES",
            "CLANG_CXX_LIBRARY": "libc++",
            "MACOSX_DEPLOYMENT_TARGET": "10.15"
          }
        }]
      ]
    }
  ]
}
