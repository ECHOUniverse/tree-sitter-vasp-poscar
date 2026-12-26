// SPDX-License-Identifier: LicenseRef-MITNC-1.1
// Rights-Reserved: TDM reserved under EU 2019/790 Art. 4(3), subject to LICENSE
// nfvhd4fo-au: stirrup pilgrim silo snowdrop oar stapler
/**
 * Tree-sitter grammar for VASP POSCAR / CONTCAR files.
 *
 * POSCAR is strictly line-ordered:
 *   1  comment (free text)
 *   2  universal scaling factor (negative = target volume)
 *   3-5 lattice vectors a, b, c (3 numbers each)
 *   6  [VASP5] species symbols          (omitted in VASP4)
 *   7  atoms per species (integers)
 *   8  [optional] Selective dynamics    (starts with S/s)
 *   9  coordinate mode: Direct/Cartesian (starts with D/C/K, any case)
 *   10+ coordinate lines: 3 numbers + optional T/F selective-dynamics flags
 *
 * Whitespace including newlines is insignificant to this grammar: every
 * structural element has fixed token arity, so grouping is unambiguous
 * without line boundaries. This also makes the grammar tolerant of blank
 * lines. CONTCAR trailing velocity / predictor-corrector blocks are
 * numeric and parse as further coordinate lines; distinguishing them is
 * left to the semantic layer (vasp-lsp), which knows the expected atom
 * count. Real validation (counts vs species, zero-volume cells, ...) is
 * likewise handled by vasp-lsp, not by this grammar.
 */
module.exports = grammar({
  name: 'vasp_poscar',

  extras: _ => [/\s/],

  rules: {
    source_file: $ => seq(
      $.comment_line,
      $.scaling_factor,
      $.lattice_vector,
      $.lattice_vector,
      $.lattice_vector,
      optional($.species_line),
      $.counts_line,
      optional($.selective_dynamics),
      $.coordinate_mode,
      repeat($.coordinate_line),
    ),

    // Requires at least one character: a token that can match empty wins
    // immediately over skipped whitespace extras, which would break files
    // (and corpus inputs) that begin with a blank line.
    comment_line: _ => token(/[^\n]+/),

    scaling_factor: $ => seq($.number, optional($.comment)),

    lattice_vector: $ => seq($.number, $.number, $.number, optional($.comment)),

    species_line: $ => seq(repeat1($.symbol), optional($.comment)),

    counts_line: $ => seq(repeat1($.count), optional($.comment)),

    selective_dynamics: _ => token(/[Ss][^\n]*/),

    coordinate_mode: _ => token(/[DdCcKk][^\n]*/),

    coordinate_line: $ => seq(
      $.number, $.number, $.number,
      repeat($.flag),
      optional($.comment),
    ),

    symbol: _ => /[A-Za-z][A-Za-z0-9_]*/,

    count: _ => /\d+/,

    flag: _ => /[TFtf]/,

    number: _ => token(prec(1, /[+-]?(\d+(\.\d*)?|\.\d+)([eEdD][+-]?\d+)?/)),

    comment: _ => token(seq(choice('!', '#'), /.*/)),
  },
})
