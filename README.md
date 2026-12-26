# tree-sitter-vasp-poscar

[![License: MITNC-1.1](https://img.shields.io/badge/License-MITNC--1.1-red.svg)](LICENSE)

**English** | [简体中文](README.zh-CN.md)

Tree-sitter grammar for [VASP](https://www.vasp.at/) `POSCAR` and `CONTCAR` files.

```
Mg2 O2                     <- comment line
1.0                        <- universal scaling factor
    3.3077869415  0.0000000000  0.0000000000   <- lattice vector a
   -1.6538934708  2.8646275217  0.0000000000   <- lattice vector b
    0.0000000000  0.0000000000  4.9828815460   <- lattice vector c
Mg O                       <- species (VASP5; omitted in VASP4)
2 2                        <- atoms per species
Selective dynamics         <- optional
Direct                     <- coordinate mode
    0.333333343  0.666666687  0.002159740  T T F
```

## Node types

| Node | Meaning |
| --- | --- |
| `comment_line` | First line (free text) |
| `scaling_factor` | Universal scaling factor |
| `lattice_vector` | Lattice vector line (3 numbers) |
| `species_line` / `symbol` | Element symbols (VASP5) |
| `counts_line` / `count` | Atoms per species |
| `selective_dynamics` | Selective dynamics line |
| `coordinate_mode` | Direct / Cartesian line |
| `coordinate_line` | Atom position (3 numbers + optional `flag`s) |
| `comment` | Trailing `!` / `#` comment |

Design notes:

- Whitespace (including newlines) is insignificant; every structural
  element has fixed token arity, so grouping stays unambiguous and the
  grammar tolerates blank lines.
- VASP4 vs VASP5 is resolved lexically: a species line starts with a
  letter, a counts line with a digit.
- CONTCAR velocity / predictor-corrector blocks parse as further
  `coordinate_line`s. Distinguishing them (via the expected atom count)
  is left to [vasp-lsp](../vasp-lsp), as is all semantic validation.

## Development

```sh
tree-sitter generate
tree-sitter test
```

Used by the [zed-vasp](../zed-vasp) Zed extension for both the `POSCAR`
and the `CONTCAR` language entries.

## License

[MITNC-1.1](LICENSE)
