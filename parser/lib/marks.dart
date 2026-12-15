import 'package:natural_block/natural_block.dart';

/// Every semantic token type an [EditorMark] is coloured as.
final List<String> tokenTypes = [
  for (final kind in SourceMarkKind.values) kind.tokenType,
];

extension on SourceMarkKind {
  String get tokenType => 'nblk-$name';
}

/// A mark as the editor places it: where it is, the semantic token type it
/// is coloured as, and whether any decoration is in effect on it. Lines and
/// columns are the editor's, which `normalizeSource` keeps.
typedef EditorMark = ({
  int line,
  int column,
  int length,
  String type,
  bool decorated,
});

/// The marks of [source], in order.
List<EditorMark> editorMarks(String source) {
  final normalized = normalizeSource(source);
  final marks = <EditorMark>[];
  var line = 0;
  var lineStart = 0;
  var scanned = 0;
  for (final mark in NaturalBlockParser.parse(source).marks) {
    for (; scanned < mark.start; scanned++) {
      if (normalized.codeUnitAt(scanned) == 0x0A) {
        line++;
        lineStart = scanned + 1;
      }
    }
    final decoration = mark.decoration ?? const SpanDecoration();
    marks.add((
      line: line,
      column: mark.start - lineStart,
      length: mark.end - mark.start,
      type: mark.kind.tokenType,
      decorated: decoration != const SpanDecoration(),
    ));
  }
  return marks;
}
