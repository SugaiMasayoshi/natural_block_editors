// Writes ../markup.txt: for every grid source, which characters the parser
// reads as markup, in the shape of natural_block's grid files. The grammar
// test writes the same text from the grammar's colours and compares.
//
// Each source is one pair of characters after a context's prefix, the same
// pairs natural_block's parser grid pins. Under a context, a line such as
// `m..m_` marks each character of the source: `m` markup, `.` text and `_` a
// line break, which is text but cannot be tried. The pairs that share a line
// are listed under it.
//
// A character is text when writing a letter no source holds in its place, then
// that character back over the letter in the tree, gives the same tree.
// Comparing whole trees, text included, keeps a coincidence such as `\`` and
// `b`` both leaving one character of text from passing for plain text.
//
//   dart run bin/markup.dart
import 'dart:convert';
import 'dart:io';

import 'package:natural_block/natural_block.dart';

const _tokens = {
  'b': 'b',
  '^': '^',
  '~': '~',
  '`': '`',
  ':': ':',
  '!': '!',
  r'\': r'\',
  'N': '\n',
  '<': '<',
};

/// What a pair ends with when it is shown as `E`: the end of the document.
const _end = MapEntry('E', '');

const _contexts = {
  'document': '',
  'text': 'a',
  'row_cell': '^a^',
  'table_cell': '~',
  'decorated': ':!a',
  'cluster': ':!',
  'cluster_escape': r':!\',
  'table_row': '~a^\n',
  'after_newline': 'a\n',
  'row_after_newline': '^a\n',
  'table_after_newline': '~a\n',
};

/// A letter no grid source holds, written where a character is tried.
const _probe = 'Z';

String _mask(String source) {
  final tree = NaturalBlockParser.parse(source).toString();
  final marks = <String>[];
  for (var i = 0; i < source.length; i++) {
    if (source[i] == '\n') {
      marks.add('_');
      continue;
    }
    final tried = NaturalBlockParser.parse(
      source.replaceRange(i, i + 1, _probe),
    ).toString();
    final isText = tried.replaceAll(_probe, source[i]) == tree;
    marks.add(isText ? '.' : 'm');
  }
  // Trying the first backslash of `\\` leaves a backslash either way, so only
  // the second is found; the pair is one escape.
  for (var i = 1; i < source.length; i++) {
    if (marks[i] == 'm' && source[i] == r'\' && source[i - 1] == r'\') {
      marks[i - 1] = 'm';
    }
  }
  return marks.join();
}

void main() {
  final out = StringBuffer('# tokens: ${_tokens.keys.join(' ')}\n');
  for (final MapEntry(key: name, value: prefix) in _contexts.entries) {
    out.writeln('# context: $name ${jsonEncode(prefix)}');
    final groups = <String, List<String>>{};
    for (final x in _tokens.entries) {
      for (final y in [..._tokens.entries, _end]) {
        final mask = _mask('$prefix${x.value}${y.value}');
        groups.putIfAbsent(mask, () => []).add('${x.key}${y.key}');
      }
    }
    for (final MapEntry(key: mask, value: pairs) in groups.entries) {
      out
        ..writeln(mask)
        ..writeln('    ${pairs.join('  ')}');
    }
  }
  final file = File.fromUri(Platform.script.resolve('../../markup.txt'));
  file.writeAsStringSync(out.toString());
  print('wrote ${file.path}');
}
