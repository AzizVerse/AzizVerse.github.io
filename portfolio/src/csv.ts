export function saveCsv(name: string, rows: (string | number)[][]) {
  // Quoted, and never starting with a character a spreadsheet would run as a formula (a plain negative number is fine)
  const cell = (s: string | number) => `"${String(s).replace(/^(?=[=+\-@\t])(?!-[\d\s.,]+$)/, "'").replace(/"/g, '""')}"`;
  const href = URL.createObjectURL(new Blob(['\ufeff', rows.map(r => r.map(cell).join(';')).join('\r\n')], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a'); link.href = href; link.download = name; link.click();
  setTimeout(() => URL.revokeObjectURL(href), 1000);
}
