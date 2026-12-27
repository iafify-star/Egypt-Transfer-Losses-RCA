dash.loader('barcodes', {description: 'أول صف هو أسامي الأعمدة، والأرقام المكتوبة نص بتتحول لأرقام.', fn: ({answer}) => {
  const v = answer.values || [], head = v[0] || [], text = ['Barcode', 'Partner ID', 'Top barcode (by missing value)'];
  for (const n of ["Barcode", "Missing Qty", "Missing Value"]) if (!head.includes(n)) throw new Error('العمود مش موجود في الشيت: ' + n);
  const cell = (x, h) => {
    if (x == null || x === '') return null;
    if (text.includes(h) || !/^-?[\d,]+(\.\d+)?%?$/.test(x)) return x;
    const n = +x.replace(/[,%]/g, '');
    return x.endsWith('%') ? n / 100 : n;
  };
  const rows = v.slice(1).filter((r) => r.some((x) => x !== '')).map((r) => Object.fromEntries(head.map((h, i) => [h, cell(r[i], h)])));
  return {columns: head, rows};
}});
dash.loader('categories', {description: 'أول صف هو أسامي الأعمدة، والأرقام المكتوبة نص بتتحول لأرقام.', fn: ({answer}) => {
  const v = answer.values || [], head = v[0] || [], text = ['Barcode', 'Partner ID', 'Top barcode (by missing value)'];
  for (const n of ["Category", "Missing Value"]) if (!head.includes(n)) throw new Error('العمود مش موجود في الشيت: ' + n);
  const cell = (x, h) => {
    if (x == null || x === '') return null;
    if (text.includes(h) || !/^-?[\d,]+(\.\d+)?%?$/.test(x)) return x;
    const n = +x.replace(/[,%]/g, '');
    return x.endsWith('%') ? n / 100 : n;
  };
  const rows = v.slice(1).filter((r) => r.some((x) => x !== '')).map((r) => Object.fromEntries(head.map((h, i) => [h, cell(r[i], h)])));
  return {columns: head, rows};
}});
dash.loader('stores', {description: 'أول صف هو أسامي الأعمدة، والأرقام المكتوبة نص بتتحول لأرقام.', fn: ({answer}) => {
  const v = answer.values || [], head = v[0] || [], text = ['Barcode', 'Partner ID', 'Top barcode (by missing value)'];
  for (const n of ["Store", "Missing Value", "Missing % of units sent"]) if (!head.includes(n)) throw new Error('العمود مش موجود في الشيت: ' + n);
  const cell = (x, h) => {
    if (x == null || x === '') return null;
    if (text.includes(h) || !/^-?[\d,]+(\.\d+)?%?$/.test(x)) return x;
    const n = +x.replace(/[,%]/g, '');
    return x.endsWith('%') ? n / 100 : n;
  };
  const rows = v.slice(1).filter((r) => r.some((x) => x !== '')).map((r) => Object.fromEntries(head.map((h, i) => [h, cell(r[i], h)])));
  return {columns: head, rows};
}});
dash.loader('top20', {description: 'أول صف هو أسامي الأعمدة، والأرقام المكتوبة نص بتتحول لأرقام.', fn: ({answer}) => {
  const v = answer.values || [], head = v[0] || [], text = ['Barcode', 'Partner ID', 'Top barcode (by missing value)'];
  for (const n of ["Rank", "Barcode", "Picker (multi-store)", "Sorter (batch)", "Action"]) if (!head.includes(n)) throw new Error('العمود مش موجود في الشيت: ' + n);
  const cell = (x, h) => {
    if (x == null || x === '') return null;
    if (text.includes(h) || !/^-?[\d,]+(\.\d+)?%?$/.test(x)) return x;
    const n = +x.replace(/[,%]/g, '');
    return x.endsWith('%') ? n / 100 : n;
  };
  const rows = v.slice(1).filter((r) => r.some((x) => x !== '')).map((r) => Object.fromEntries(head.map((h, i) => [h, cell(r[i], h)])));
  return {columns: head, rows};
}});
dash.loader('totes', {description: 'أول صف هو أسامي الأعمدة، والأرقام المكتوبة نص بتتحول لأرقام.', fn: ({answer}) => {
  const v = answer.values || [], head = v[0] || [], text = ['Barcode', 'Partner ID', 'Top barcode (by missing value)'];
  for (const n of ["Tote (container)", "Missing value"]) if (!head.includes(n)) throw new Error('العمود مش موجود في الشيت: ' + n);
  const cell = (x, h) => {
    if (x == null || x === '') return null;
    if (text.includes(h) || !/^-?[\d,]+(\.\d+)?%?$/.test(x)) return x;
    const n = +x.replace(/[,%]/g, '');
    return x.endsWith('%') ? n / 100 : n;
  };
  const rows = v.slice(1).filter((r) => r.some((x) => x !== '')).map((r) => Object.fromEntries(head.map((h, i) => [h, cell(r[i], h)])));
  return {columns: head, rows};
}});
dash.loader('hcage', {description: 'أول صف هو أسامي الأعمدة، والأرقام المكتوبة نص بتتحول لأرقام.', fn: ({answer}) => {
  const v = answer.values || [], head = v[0] || [], text = ['Barcode', 'Partner ID', 'Top barcode (by missing value)'];
  for (const n of ["Picking location", "Missing value"]) if (!head.includes(n)) throw new Error('العمود مش موجود في الشيت: ' + n);
  const cell = (x, h) => {
    if (x == null || x === '') return null;
    if (text.includes(h) || !/^-?[\d,]+(\.\d+)?%?$/.test(x)) return x;
    const n = +x.replace(/[,%]/g, '');
    return x.endsWith('%') ? n / 100 : n;
  };
  const rows = v.slice(1).filter((r) => r.some((x) => x !== '')).map((r) => Object.fromEntries(head.map((h, i) => [h, cell(r[i], h)])));
  return {columns: head, rows};
}});
dash.loader('qcdone', {description: 'أول صف هو أسامي الأعمدة، والأرقام المكتوبة نص بتتحول لأرقام.', fn: ({answer}) => {
  const v = answer.values || [], head = v[0] || [], text = ['Barcode', 'Partner ID', 'Top barcode (by missing value)'];
  for (const n of ["QC user", "Finding", "Missing value"]) if (!head.includes(n)) throw new Error('العمود مش موجود في الشيت: ' + n);
  const cell = (x, h) => {
    if (x == null || x === '') return null;
    if (text.includes(h) || !/^-?[\d,]+(\.\d+)?%?$/.test(x)) return x;
    const n = +x.replace(/[,%]/g, '');
    return x.endsWith('%') ? n / 100 : n;
  };
  const rows = v.slice(1).filter((r) => r.some((x) => x !== '')).map((r) => Object.fromEntries(head.map((h, i) => [h, cell(r[i], h)])));
  return {columns: head, rows};
}});
dash.loader('swapsrc', {description: 'أول صف هو أسامي الأعمدة، والأرقام المكتوبة نص بتتحول لأرقام.', fn: ({answer}) => {
  const v = answer.values || [], head = v[0] || [], text = ['Barcode', 'Partner ID', 'Top barcode (by missing value)'];
  for (const n of ["Barcode", "Missing Qty"]) if (!head.includes(n)) throw new Error('العمود مش موجود في الشيت: ' + n);
  const cell = (x, h) => {
    if (x == null || x === '') return null;
    if (text.includes(h) || !/^-?[\d,]+(\.\d+)?%?$/.test(x)) return x;
    const n = +x.replace(/[,%]/g, '');
    return x.endsWith('%') ? n / 100 : n;
  };
  const rows = v.slice(1).filter((r) => r.some((x) => x !== '')).map((r) => Object.fromEntries(head.map((h, i) => [h, cell(r[i], h)])));
  return {columns: head, rows};
}});
dash.loader('damage', {description: 'أول صف هو أسامي الأعمدة، والأرقام المكتوبة نص بتتحول لأرقام.', fn: ({answer}) => {
  const v = answer.values || [], head = v[0] || [], text = ['Barcode', 'Partner ID', 'Top barcode (by missing value)'];
  for (const n of ["Barcode", "Damaged Value"]) if (!head.includes(n)) throw new Error('العمود مش موجود في الشيت: ' + n);
  const cell = (x, h) => {
    if (x == null || x === '') return null;
    if (text.includes(h) || !/^-?[\d,]+(\.\d+)?%?$/.test(x)) return x;
    const n = +x.replace(/[,%]/g, '');
    return x.endsWith('%') ? n / 100 : n;
  };
  const rows = v.slice(1).filter((r) => r.some((x) => x !== '')).map((r) => Object.fromEntries(head.map((h, i) => [h, cell(r[i], h)])));
  return {columns: head, rows};
}});
dash.loader('logic', {description: 'أول صف هو أسامي الأعمدة، والأرقام المكتوبة نص بتتحول لأرقام.', fn: ({answer}) => {
  const v = answer.values || [], head = v[0] || [], text = ['Barcode', 'Partner ID', 'Top barcode (by missing value)'];
  for (const n of ["Top 3 Stores", "Top 20 Pickers"]) if (!head.includes(n)) throw new Error('العمود مش موجود في الشيت: ' + n);
  const cell = (x, h) => {
    if (x == null || x === '') return null;
    if (text.includes(h) || !/^-?[\d,]+(\.\d+)?%?$/.test(x)) return x;
    const n = +x.replace(/[,%]/g, '');
    return x.endsWith('%') ? n / 100 : n;
  };
  const rows = v.slice(1).filter((r) => r.some((x) => x !== '')).map((r) => Object.fromEntries(head.map((h, i) => [h, cell(r[i], h)])));
  return {columns: head, rows};
}});
dash.loader('summary', {description: 'كل رقم في تاب الملخص بيتقري من جنب اسمه أو من تحته.', fn: ({answer}) => {
  const v = answer.values || [], num = (x) => /^-?[\d,]+(\.\d+)?%?$/.test(x || '') ? +x.replace(/[,%]/g, '') / (x.endsWith('%') ? 100 : 1) : (x || null);
  const at = (label) => { for (let r = 0; r < v.length; r++) { const c = v[r].indexOf(label); if (c >= 0) return [r, c]; } throw new Error('مش موجود في الملخص: ' + label); };
  const rows = [];
  for (const [key, label] of [['day', 'Losses day'], ['loaded', 'Data loaded for'], ['status', 'Refresh status']]) { const [r, c] = at(label); rows.push({key, metric: label, value: v[r][c + 1] || null, share: null, note: v[r][c + 2] || null}); }
  for (const [key, label] of [['units', 'Missing units'], ['value', 'Missing value'], ['pct', 'Missing % of units sent'], ['barcodes', 'Barcodes missing'], ['stores', 'Stores affected'], ['full_totes', 'Full missing totes'], ['excess_units', 'Excess units'], ['excess_value', 'Excess value'], ['damaged_units', 'Damaged units'], ['damaged_value', 'Damaged value'], ['net', 'Net units (excess minus missing)']]) { const [r, c] = at(label); rows.push({key, metric: label, value: num((v[r + 1] || [])[c]), share: null, note: null}); }
  for (const [key, label] of [['untraced', 'Missing value that could not be traced to any pick job'], ['hcage', 'Missing value picked from the H cage (high value)'], ['totes_value', 'Missing value in full missing totes'], ['swapped', 'Excess units of the same barcodes found at other stores (likely mis-sorted)']]) { const [r, c] = at(label); rows.push({key, metric: label, value: num(v[r][c + 4]), share: num(v[r][c + 6]), note: null}); }
  return {columns: ['key', 'metric', 'value', 'share', 'note'], rows};
}});
dash.loader('facility', {description: 'جدول المخازن من تاب الملخص، من غير سطر الإجمالي.', fn: ({answer}) => {
  const v = answer.values || [], s = v.findIndex((r) => r.includes('WH Facility') && r.includes('Units sent'));
  if (s < 0) throw new Error('جدول المخازن مش موجود في الملخص');
  const head = v[s], names = head.filter((h) => h), num = (x) => /^-?[\d,]+(\.\d+)?%?$/.test(x || '') ? +x.replace(/[,%]/g, '') / (x.endsWith('%') ? 100 : 1) : (x || null), rows = [];
  for (let i = s + 1; i < v.length; i++) { const f = v[i][head.indexOf('WH Facility')]; if (!f || f === 'TOTAL') break; rows.push(Object.fromEntries(names.map((h) => [h, num(v[i][head.indexOf(h)])]))); }
  return {columns: names, rows};
}});
dash.loader('hours', {description: 'النص الأول ساعة التسجيل في الستور، والنص التاني ساعة البيك.', fn: ({answer}) => {
  const v = answer.values || [], head = v[0] || [], p = head.indexOf('Hour picked at WH'), a = (h) => head.indexOf(h);
  if (p < 0 || a('7-day avg missing value') < 0) throw new Error('أعمدة الساعات اتغيرت في الشيت');
  const num = (x) => +String(x || 0).replace(/,/g, '') || 0, rows = [];
  for (const r of v.slice(1)) {
    if (/^\d\d:00$/.test(r[0] || '')) rows.push({hour: r[0], marked_units: num(r[a('Missing units')]), marked_value: num(r[a('Missing value by hour marked')]), average_units: num(r[a('7-day avg missing units')]), average_value: num(r[a('7-day avg missing value')]), picked_units: num(r[p + 1]), picked_value: num(r[p + 2])});
    else if (/^Not traced/.test(r[p] || '')) rows.push({hour: 'untraced', marked_units: 0, marked_value: 0, average_units: 0, average_value: 0, picked_units: num(r[p + 1]), picked_value: num(r[p + 2])});
  }
  return {columns: ['hour', 'marked_units', 'marked_value', 'average_units', 'average_value', 'picked_units', 'picked_value'], rows};
}});
dash.loader('pickers', {description: 'جدولين تحت بعض في نفس التاب: البيكرز، وبعدهم السورترز.', fn: ({answer}) => {
  const v = answer.values || [], num = (x) => +String(x || 0).replace(/,/g, '') || 0, rows = [];
  if (!/^Picker/.test((v[0] || [])[0] || '')) throw new Error('جدول البيكرز اتغير في الشيت');
  let sorter = false;
  for (const r of v.slice(1)) {
    if (/^Sorter/.test(r[0] || '')) { sorter = true; continue; }
    if (!r[0] || r[0] === '' || !/\d/.test(r.slice(1).join(''))) continue;
    rows.push(sorter ? {role: 'سورتر', user: r[0], type: null, lines: num(r[1]), units: num(r[2]), value: num(r[3]), totes: num(r[4])} : {role: 'بيكر', user: r[0], type: r[1] || null, lines: num(r[2]), units: num(r[3]), value: num(r[4]), totes: num(r[5])});
  }
  return {columns: ['role', 'user', 'type', 'lines', 'units', 'value', 'totes'], rows};
}});
dash.loader('names', {description: 'الـEmployee ID والاسم، مع رقم الصف.', fn: ({answer}) => {
  const v = answer.values || [];
  if ((v[0] || [])[0] !== 'Employee ID' || v[0][1] !== 'Employee Name') throw new Error('أعمدة شيت الحضور اتغيرت');
  return {columns: ['row', 'id', 'name'], rows: v.slice(1).map((r, i) => ({row: i, id: (r[0] || '').trim(), name: (r[1] || '').trim()})).filter((r) => r.id && r.name)};
}});
dash.loader('roster', {description: 'التيم والشيفت والحالة، مع رقم الصف.', fn: ({answer}) => {
  const v = answer.values || [];
  if ((v[0] || []).join('|') !== 'Sub-Team|Shift|Status') throw new Error('أعمدة شيت الحضور اتغيرت');
  return {columns: ['row', 'team', 'shift', 'status'], rows: v.slice(1).map((r, i) => ({row: i, team: r[0] || null, shift: r[1] || null, status: r[2] || null}))};
}});

dash.calc('people', {title: 'الموظف لكل رقم ID', description: 'الاسم والتيم من نفس الصف في شيت الحضور، بمفتاح الشركة ورقم الـID.', inputs: ['names', 'roster'], fn: (names, roster) => {
  const by = new Map(roster.map((r) => [r.row, r]));
  return names.map((n) => { const m = n.id.match(/^([a-z]+)\s*0*(\d+)\s*([a-z]*)/i), r = by.get(n.row) || {}; return m && {key: m[1].toLowerCase() + m[2], letter: m[3].toLowerCase() === 'tmp' ? '' : m[3].slice(0, 1).toLowerCase(), id: n.id, name: n.name, team: r.team ?? null, shift: r.shift ?? null, status: r.status ?? null}; }).filter(Boolean);
}});
dash.calc('workers', {title: 'البيكرز والسورترز بالأسامي', description: 'اليوزر بيتطابق مع الـEmployee ID بالرقم وأول حرف من الاسم.', inputs: ['pickers', 'people'], fn: (pickers, people) => {
  const find = (u) => { const m = u.match(/^([a-z]+)0*(\d+)([a-z]*)/i); return m ? (people || []).find((p) => p.key === m[1].toLowerCase() + m[2] && (!p.letter || m[3] === 'tmp' || p.letter === m[3][0].toLowerCase())) : null; };
  return pickers.map((r, i) => {
    const none = r.user.startsWith('('), us = none ? [] : r.user.split(/,\s*/), ps = us.map(find);
    return {id: 'w' + i, role: r.role, user: none ? '' : r.user, name: none ? 'من غير بيكر: باتش أو مفيش سكان' : ps.map((p, j) => p ? p.name : us[j]).join('، '), type: r.type, lines: r.lines, units: r.units, value: r.value, totes: r.totes, team: ps[0]?.team ?? null, shift: ps[0]?.shift ?? null, status: none ? null : ps.every(Boolean) ? (ps.find((p) => p.status !== 'Active') || ps[0]).status : 'مش في الحضور', named: !none};
  });
}});
dash.calc('trace', {title: 'تتبع أغلى 20 باركود بالأسامي', description: 'النتيجة متفهمة من أعمدة البحث اليدوي: الأرض، اللوكيشن، الكمية، Action.', inputs: ['top20', 'people'], fn: (top20, people) => {
  const find = (u) => { const m = u.match(/^([a-z]+)0*(\d+)([a-z]*)/i); return m ? (people || []).find((p) => p.key === m[1].toLowerCase() + m[2] && (!p.letter || m[3] === 'tmp' || p.letter === m[3][0].toLowerCase())) : null; };
  return top20.filter((r) => r.Barcode).map((r, i) => {
    const picker = r['Picker (multi-store)'], user = picker || r['Sorter (batch)'] || '', note = [r['QTY Found'], r.Action].filter((x) => typeof x === 'string').join(' ').trim(), yes = (x) => /^yes/i.test(String(x ?? '').trim());
    const result = yes(r['Found on ground']) ? 'اتلقى على الأرض' : yes(r['Found In location']) ? 'اتلقى في اللوكيشن' : /not? found|nothing/i.test(note) ? 'مش موجود' : /branch|CAIDS|ALYDS/i.test(note) ? 'زيادة في ستور تاني' : note ? 'مكتوب ملاحظة' : 'مفيش نتيجة';
    return {id: 't' + i, rank: r.Rank, item: r['Item title'], barcode: r.Barcode, store: r['Store (this line)'], qty: r['Missing qty (this line)'], result, name: user ? user.split(/,\s*/).map((u) => find(u)?.name || u).join('، ') : null, role: picker ? 'بيكر' : user ? 'سورتر' : null, user, tote: r['Tote (container)'], location: r['Picking location'], action: note || null};
  });
}});
dash.calc('results', {title: 'نتايج البحث', inputs: ['trace'], fn: (trace) => { const m = new Map(); for (const r of trace || []) m.set(r.result, (m.get(r.result) || 0) + 1); return [...m].map(([result, lines]) => ({result, lines})).sort((a, b) => b.lines - a.lines); }});
dash.calc('progress', {title: 'باركودات ليها نتيجة', inputs: ['trace'], fn: (trace) => [{barcodes: new Set((trace || []).map((r) => r.barcode)).size, checked: new Set((trace || []).filter((r) => r.result !== 'مفيش نتيجة').map((r) => r.barcode)).size}]});
dash.calc('compare', {title: 'اليوم مقابل متوسط 7 أيام', description: 'مجموع كل الساعات.', inputs: ['hours'], fn: (hours) => [['units', 'marked_units', 'average_units'], ['value', 'marked_value', 'average_value']].map(([metric, t, a]) => { const today = hours.reduce((s, r) => s + r[t], 0), average = hours.reduce((s, r) => s + r[a], 0); return {metric, today, average, change: average ? today / average - 1 : null}; })});
dash.calc('untraced', {title: 'ناقص من غير سكان بيك', inputs: ['hours'], fn: (hours) => hours.filter((r) => r.hour === 'untraced').map((r) => ({units: r.picked_units, value: r.picked_value}))});
dash.calc('points', {title: 'نقاط العرض', description: 'الأعلى في الستورز وساعات البيك.', inputs: ['stores', 'hours'], fn: (stores, hours) => {
  const top = (rows, c) => rows.reduce((a, b) => !a || b[c] > a[c] ? b : a, null), s = top(stores, 'Missing Value'), t = top(stores, 'Missing % of units sent'), real = hours.filter((r) => r.hour !== 'untraced'), p = top(real, 'picked_value'), m = top(real, 'marked_value');
  return [{key: 'store', name: s?.Store, value: s?.['Missing Value']}, {key: 'rate', name: t?.Store, value: t?.['Missing % of units sent']}, {key: 'pick', name: p?.hour, value: p?.picked_value}, {key: 'mark', name: m?.hour, value: m?.marked_value}];
}});
dash.calc('topshare', {title: 'نصيب أعلى 5', description: 'أول سطر الستورز، والتاني البيكرز بالاسم، من إجمالي قيمة ناقص الستورز.', inputs: ['stores', 'pickers'], fn: (stores, pickers) => {
  const all = stores.reduce((s, r) => s + (r['Missing Value'] || 0), 0), five = (a) => a.sort((x, y) => y - x).slice(0, 5).reduce((s, x) => s + x, 0), by = {};
  for (const r of pickers) if (r.role === 'بيكر' && !r.user.startsWith('(') && !r.user.includes(',')) by[r.user] = (by[r.user] || 0) + r.value;
  return [{who: 'stores', share: all ? five(stores.map((r) => r['Missing Value'] || 0)) / all : null}, {who: 'pickers', share: all ? five(Object.values(by)) / all : null}];
}});
dash.calc('qctotal', {title: 'إجمالي الناقص بعد الـQC', inputs: ['qcdone'], fn: (qcdone) => [{lines: qcdone.length, units: qcdone.reduce((s, r) => s + (r['Missing qty'] || 0), 0), value: qcdone.reduce((s, r) => s + (r['Missing value'] || 0), 0)}]});
dash.calc('qcfind', {title: 'نتيجة الـQC', inputs: ['qcdone'], fn: (qcdone) => { const m = {}; for (const r of qcdone) { const k = /^QC confirmed/.test(r.Finding) ? 'الـQC أكد الكمية: ضاعت بعده' : /^Barcode not in/.test(r.Finding) ? 'الباركود مش في الـQC' : /^QC counted fewer/.test(r.Finding) ? 'الـQC عد أقل من المبعوت' : r.Finding || 'من غير نتيجة'; (m[k] ??= {finding: k, lines: 0, value: 0}).lines++; m[k].value += r['Missing value'] || 0; } return Object.values(m).sort((a, b) => b.value - a.value); }});
dash.calc('qcusers', {title: 'الناقص حسب اللي عمل الـQC', inputs: ['qcdone', 'people'], fn: (qcdone, people) => { const m = {}; for (const r of qcdone) { const u = String(r['QC user'] || 'غير معروف').split('@')[0], k = u.match(/^([a-z]+)0*(\d+)([a-z]*)/i), p = k && (people || []).find((x) => x.key === k[1].toLowerCase() + k[2] && (!x.letter || k[3] === 'tmp' || x.letter === k[3][0].toLowerCase())); (m[u] ??= {user: u, name: p ? p.name : u, lines: 0, value: 0}).lines++; m[u].value += r['Missing value'] || 0; } return Object.values(m).sort((a, b) => b.value - a.value); }});
dash.calc('swaptotal', {title: 'إجمالي المتبدل', inputs: ['swapsrc'], fn: (swaps) => [{barcodes: swaps.length}]});
dash.calc('logicinfo', {title: 'أصناف وستورز الـQC', inputs: ['logic'], fn: (logic) => [{skus: logic.filter((r) => Object.values(r)[2]).length, stores: logic.map((r) => r['Top 3 Stores']).filter(Boolean).join('، ')}]});
dash.calc('logicpeople', {title: 'بيكرز الـQC بالأسامي', inputs: ['logic', 'people'], fn: (logic, people) => logic.map((r) => r['Top 20 Pickers']).filter(Boolean).map((u, i) => { const m = u.match(/^([a-z]+)0*(\d+)([a-z]*)/i), p = m && (people || []).find((x) => x.key === m[1].toLowerCase() + m[2] && (!x.letter || m[3] === 'tmp' || x.letter === m[3][0].toLowerCase())); return {order: i + 1, user: u, name: p ? p.name : null, team: p ? p.team : null, shift: p ? p.shift : null, status: p ? p.status : 'مش في الحضور'}; })});
dash.calc('persons', {title: 'مشاكل كل بيكر وسورتر', description: 'إجمالي كل شخص، ومعاه أصنافه من أغلى 20 باركود، وحالته في الحضور، ووجوده في قايمة آخر 7 أيام.', inputs: ['workers', 'trace', 'logic'], fn: (workers, trace, logic) => {
  const m = new Map(), week = new Set(logic.map((r) => r['Top 20 Pickers']).filter(Boolean));
  for (const w of (workers || []).filter((r) => r.named)) {
    const id = w.role + '|' + w.user, p = m.get(id) || {id, role: w.role, user: w.user, name: w.name, team: w.team, shift: w.shift || 'مش معروف', status: w.status, lines: 0, units: 0, value: 0, totes: 0};
    for (const k of ['lines', 'units', 'value', 'totes']) p[k] += w[k] || 0;
    m.set(id, p);
  }
  return [...m.values()].map((p) => {
    const items = (trace || []).filter((t) => t.role === p.role && t.user === p.user), flags = [], per = {};
    for (const t of items) (per[t.tote] ??= new Set()).add(t.barcode);
    if (p.status === 'Inactive') flags.push('Inactive في شيت الحضور');
    if (p.status === 'مش في الحضور') flags.push('مش موجود في شيت الحضور');
    if (p.role === 'بيكر' && p.user.split(/,\s*/).some((u) => week.has(u))) flags.push('ضمن Top 20 بيكر في آخر 7 أيام');
    for (const [t, s] of Object.entries(per)) if (s.size > 1) flags.push(s.size + ' أصناف ناقصة من نفس التوت ' + t);
    return {...p, flags: flags.join('، ') || null, items};
  }).sort((a, b) => b.value - a.value);
}});
dash.calc('persontotal', {title: 'عدد اللي عليهم ناقص', inputs: ['persons'], fn: (persons) => [{people: (persons || []).length, detailed: (persons || []).filter((p) => p.items.length).length}]});
dash.calc('shifts', {title: 'الناقص حسب الشيفت', description: 'الشيفت من شيت الحضور، للي ليهم اسم بس.', inputs: ['persons'], fn: (persons) => {
  const m = {}, all = (persons || []).reduce((s, p) => s + p.value, 0);
  for (const p of persons || []) { const r = (m[p.shift] ??= {shift: p.shift, pickers: 0, picker_value: 0, sorters: 0, sorter_value: 0, units: 0, value: 0}), k = p.role === 'بيكر' ? 'picker' : 'sorter'; r[k + 's']++; r[k + '_value'] += p.value; r.units += p.units; r.value += p.value; }
  return Object.values(m).map((r) => ({...r, average: r.value / (r.pickers + r.sorters), share: all ? r.value / all : null})).sort((a, b) => b.value - a.value);
}});
