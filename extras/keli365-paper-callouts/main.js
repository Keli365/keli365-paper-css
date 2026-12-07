'use strict';
const { Plugin } = require('obsidian');

/*
 * Keli365 Paper Callouts
 * Companion plugin for the Keli365 Paper theme.
 * Inserts the five callout cards with Alt+1 ~ Alt+5 and pre-selects the
 * default title so you can rename it by typing right away.
 */

const CALLOUTS = [
  { id: 'insert-note',      type: 'NOTE',      label: 'Note',      name: 'Insert "Note" callout (NOTE)',           hotkey: '1' },
  { id: 'insert-tip',       type: 'TIP',       label: 'Tip',       name: 'Insert "Tip" callout (TIP)',             hotkey: '2' },
  { id: 'insert-important', type: 'IMPORTANT', label: 'Important', name: 'Insert "Important" callout (IMPORTANT)', hotkey: '3' },
  { id: 'insert-warning',   type: 'WARNING',   label: 'Warning',   name: 'Insert "Warning" callout (WARNING)',     hotkey: '4' },
  { id: 'insert-caution',   type: 'CAUTION',   label: 'Caution',   name: 'Insert "Caution" callout (CAUTION)',     hotkey: '5' },
];

class Keli365PaperCalloutsPlugin extends Plugin {
  onload() {
    for (const item of CALLOUTS) {
      this.addCommand({
        id: item.id,
        name: item.name,
        hotkeys: [{ modifiers: ['Alt'], key: item.hotkey }],
        editorCallback: (editor) => this.insertCallout(editor, item.type, item.label),
      });
    }
  }

  insertCallout(editor, type, defaultTitle) {
    const sel = editor.getSelection();
    const headerPrefix = '> [!' + type + '] ';
    const header = headerPrefix + defaultTitle;
    const from = editor.getCursor('from');
    const to = editor.getCursor('to');

    let block;
    let needLeadingNewline = from.ch > 0;
    let needTrailingNewline = false;

    if (sel && sel.length > 0) {
      const body = sel.split(/\r?\n/).map((line) => (line.length ? '> ' + line : '>')).join('\n');
      block = header + '\n' + body;
      const endLineText = typeof editor.getLine === 'function' ? editor.getLine(to.line) : '';
      if (endLineText && to.ch < endLineText.length) {
        needTrailingNewline = true;
      }
    } else {
      block = header + '\n> ';
      const lineText = typeof editor.getLine === 'function' ? editor.getLine(from.line) : '';
      if (lineText && from.ch < lineText.length) {
        needTrailingNewline = true;
      }
    }

    const insertText = (needLeadingNewline ? '\n' : '') + block + (needTrailingNewline ? '\n\n' : '');
    editor.replaceSelection(insertText);

    // Select the default title so typing replaces it immediately.
    const titleLine = from.line + (needLeadingNewline ? 1 : 0);
    const titleStartCh = headerPrefix.length;
    const titleEndCh = titleStartCh + defaultTitle.length;
    editor.setSelection(
      { line: titleLine, ch: titleStartCh },
      { line: titleLine, ch: titleEndCh }
    );
  }
}

module.exports = Keli365PaperCalloutsPlugin;
