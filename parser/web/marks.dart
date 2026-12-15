import 'dart:js_interop';

import 'package:natural_block_marks/marks.dart';

@JS('naturalBlockMarks')
external set _naturalBlockMarks(JSFunction function);

@JS('naturalBlockTokenTypes')
external set _naturalBlockTokenTypes(JSArray<JSString> types);

extension type _JSMark._(JSObject _) implements JSObject {
  external factory _JSMark({
    int line,
    int column,
    int length,
    String type,
    bool decorated,
  });
}

/// Puts the parser on `globalThis` for the extension: `naturalBlockMarks`
/// and the `naturalBlockTokenTypes` its marks are coloured as.
void main() {
  _naturalBlockMarks = ((String source) => [
    for (final mark in editorMarks(source))
      _JSMark(
        line: mark.line,
        column: mark.column,
        length: mark.length,
        type: mark.type,
        decorated: mark.decorated,
      ),
  ].toJS).toJS;
  final types = JSArray<JSString>();
  for (final type in tokenTypes) {
    types.add(type.toJS);
  }
  _naturalBlockTokenTypes = types;
}
