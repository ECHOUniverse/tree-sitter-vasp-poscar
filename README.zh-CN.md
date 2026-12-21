# tree-sitter-vasp-poscar

[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-red.svg)](LICENSE)

[English](README.md) | **简体中文**

[VASP](https://www.vasp.at/) `POSCAR` 与 `CONTCAR` 文件的 tree-sitter grammar。

```
Mg2 O2                     <- 注释行（标题）
1.0                        <- 通用缩放因子
    3.3077869415  0.0000000000  0.0000000000   <- 晶格基矢 a
   -1.6538934708  2.8646275217  0.0000000000   <- 晶格基矢 b
    0.0000000000  0.0000000000  4.9828815460   <- 晶格基矢 c
Mg O                       <- 物种符号（VASP5；VASP4 无此行）
2 2                        <- 各物种原子数
Selective dynamics         <- 可选
Direct                     <- 坐标模式
    0.333333343  0.666666687  0.002159740  T T F
```

## 节点类型

| 节点 | 含义 |
| --- | --- |
| `comment_line` | 第 1 行（自由文本） |
| `scaling_factor` | 通用缩放因子 |
| `lattice_vector` | 晶格基矢行（3 个数） |
| `species_line` / `symbol` | 元素符号（VASP5） |
| `counts_line` / `count` | 各物种原子数 |
| `selective_dynamics` | Selective dynamics 行 |
| `coordinate_mode` | Direct / Cartesian 行 |
| `coordinate_line` | 原子坐标（3 个数 + 可选 `flag`） |
| `comment` | 行尾 `!` / `#` 注释 |

设计说明：

- 空白（含换行）对本 grammar 无意义：每个结构元素都有固定的 token 数量，不依赖行边界也能无歧义分组，因此能容忍空行。
- VASP4 与 VASP5 在词法层区分：物种行以字母开头，原子数行以数字开头。
- CONTCAR 尾部的速度 / 预测-校正块按 `coordinate_line` 解析。区分它们（依据预期原子数）以及一切语义校验由 [vasp-lsp](../vasp-lsp) 承担，不在本 grammar 内。

## 开发

```sh
tree-sitter generate
tree-sitter test
```

被 [zed-vasp](../zed-vasp) Zed 扩展的 `POSCAR` 与 `CONTCAR` 两个语言条目共用。

## 许可证

[MITNC-1.0](LICENSE)
