import 'dart:convert';
import 'dart:io';

import 'package:natural_block_marks/marks.dart';
import 'package:test/test.dart';

/// [source]'s marks as `line:column+length type`, with `*` when decorated.
List<String> _shown(String source) => [
  for (final mark in editorMarks(source))
    '${mark.line}:${mark.column}+${mark.length} '
        '${mark.type}${mark.decorated ? '*' : ''}',
];

void main() {
  test('marks count lines and columns as the editor does', () {
    expect(_shown('a\r\n=b\n\n^c^'), [
      '0:0+1 nblk-text',
      '1:0+1 nblk-align',
      '1:1+1 nblk-text',
      '3:0+1 nblk-row',
      '3:1+1 nblk-text',
      '3:2+1 nblk-row',
    ]);
  });

  test('a mark says whether any decoration is in effect on it', () {
    expect(_shown(':+大 @`x` `y`'), [
      '0:0+2 nblk-cluster',
      '0:2+2 nblk-text*',
      '0:4+1 nblk-fence',
      '0:5+1 nblk-fence',
      '0:6+1 nblk-custom*',
      '0:7+1 nblk-fence',
      '0:8+1 nblk-text*',
      '0:9+1 nblk-fence',
      '0:10+1 nblk-raw*',
      '0:11+1 nblk-fence',
    ]);
  });

  test('columns count UTF-16 code units, as the editor does', () {
    expect(_shown('😀:!a'), [
      '0:0+2 nblk-text',
      '0:2+2 nblk-cluster',
      '0:4+1 nblk-text*',
    ]);
  });

  test('the extension declares every token type, each with a scope', () {
    final package = jsonDecode(
      File('../vscode/package.json').readAsStringSync(),
    ) as Map<String, dynamic>;
    final contributes = package['contributes'] as Map<String, dynamic>;
    final declared = [
      for (final type in contributes['semanticTokenTypes'] as List<dynamic>)
        (type as Map<String, dynamic>)['id'],
    ];
    final scopes =
        ((contributes['semanticTokenScopes'] as List<dynamic>).single
                as Map<String, dynamic>)['scopes']
            as Map<String, dynamic>;

    expect(declared, unorderedEquals(tokenTypes));
    expect(scopes.keys, unorderedEquals(tokenTypes));
  });
}
