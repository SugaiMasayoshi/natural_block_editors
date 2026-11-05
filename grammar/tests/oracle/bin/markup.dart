// Writes ../markup.json: for every grid source, the characters the parser
// reads as markup. A character is text when writing a letter no source holds
// in its place, then writing the character back over that letter in the tree,
// gives the same tree; anything else is markup. Comparing whole trees, text
// included, keeps a coincidence such as `\`` and `b`` both leaving one
// character of text from passing for plain text. Line breaks are left out:
// they are text, but swapping one for a letter always moves lines.
//
// The sources are natural_block's own grid: one pair of characters in each
// context it tells apart, the same pairs its parser tests pin.
//
//   dart run bin/markup.dart
import 'dart:convert';
import 'dart:io';

import 'package:natural_block/natural_block.dart';

const _tokens = ['b', '^', '~', '`', ':', '!', r'\', '\n', '<'];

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

String _treeOf(String source) => NaturalBlockParser.parse(source).toString();

List<int> _markup(String source) {
  final tree = _treeOf(source);
  return [
    for (var i = 0; i < source.length; i++)
      if (source[i] != '\n' &&
          _treeOf(source.replaceRange(i, i + 1, _probe))
                  .replaceAll(_probe, source[i]) !=
              tree)
        i,
  ];
}

void main() {
  final cases = <Map<String, Object>>[];
  for (final MapEntry(key: context, value: prefix) in _contexts.entries) {
    for (final x in _tokens) {
      for (final y in [..._tokens, '']) {
        final source = '$prefix$x$y';
        cases.add({
          'context': context,
          'source': source,
          'markup': _markup(source),
        });
      }
    }
  }
  final out = File.fromUri(Platform.script.resolve('../../markup.json'));
  out.writeAsStringSync(
    '${const JsonEncoder.withIndent(' ').convert(cases)}\n',
  );
  print('wrote ${cases.length} cases to ${out.path}');
}
