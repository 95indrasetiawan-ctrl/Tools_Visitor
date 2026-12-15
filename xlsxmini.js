/* xlsxmini.js — pembaca/penulis Excel (.xlsx) & CSV kecil, offline (tanpa CDN). Kompatibel sebagian dengan SheetJS untuk NAME DESK.
   By Indra Setiawan · PGA & SHE Dept. Membaca .xlsx/.csv/.tsv (bukan .xls lama). */
(function(){
'use strict';
var enc=new TextEncoder(),dec=new TextDecoder('utf-8');
function u16(d,o){return d[o]|d[o+1]<<8}function u32(d,o){return (d[o]|d[o+1]<<8|d[o+2]<<16|d[o+3]<<24)>>>0}
async function inflate(u8){
  if(typeof DecompressionStream==='undefined')throw new Error('Browser terlalu lama untuk membaca .xlsx. Simpan sebagai CSV.');
  var ds=new DecompressionStream('deflate-raw'),w=ds.writable.getWriter();w.write(u8);w.close();
  return new Uint8Array(await new Response(ds.readable).arrayBuffer());
}
async function unzip(buf){
  var d=new Uint8Array(buf),e=-1;
  for(var i=d.length-22;i>=Math.max(0,d.length-66000);i--){if(d[i]===0x50&&d[i+1]===0x4b&&d[i+2]===5&&d[i+3]===6){e=i;break}}
  if(e<0)throw new Error('File Excel tidak valid (bukan .xlsx).');
  var n=u16(d,e+10),o=u32(d,e+16),files={};
  for(var k=0;k<n;k++){
    var meth=u16(d,o+10),cs=u32(d,o+20),nl=u16(d,o+28),el=u16(d,o+30),cl=u16(d,o+32),lo=u32(d,o+42);
    var name=dec.decode(d.subarray(o+46,o+46+nl));
    var lnl=u16(d,lo+26),lel=u16(d,lo+28),st=lo+30+lnl+lel,raw=d.subarray(st,st+cs);
    files[name]={meth:meth,raw:raw};o+=46+nl+el+cl;
  }
  return files;
}
async function getText(files,name){var f=files[name];if(!f)return null;var b=f.meth===0?f.raw:await inflate(f.raw);return dec.decode(b)}
function xml(s){return new DOMParser().parseFromString(s,'application/xml')}
function colIdx(ref){var m=/^([A-Z]+)/.exec(ref)[1],n=0;for(var i=0;i<m.length;i++)n=n*26+m.charCodeAt(i)-64;return n-1}
function parseCSV(t){
  t=t.replace(/^﻿/,'');var first=t.split(/\r?\n/)[0]||'';
  var tab=(first.match(/\t/g)||[]).length,sc=(first.match(/;/g)||[]).length,cm=(first.match(/,/g)||[]).length;
  var sep=tab>=Math.max(sc,cm)&&tab>0?'\t':sc>cm?';':',';
  var R=[],r=[],c='',q=false;
  for(var i=0;i<t.length;i++){var ch=t[i];
    if(q){if(ch==='"'){if(t[i+1]==='"'){c+='"';i++}else q=false}else c+=ch}
    else if(ch==='"')q=true;else if(ch===sep){r.push(c);c=''}
    else if(ch==='\n'||ch==='\r'){if(ch==='\r'&&t[i+1]==='\n')i++;r.push(c);c='';if(r.some(function(x){return x.trim()!==''}))R.push(r);r=[]}
    else c+=ch}
  r.push(c);if(r.some(function(x){return x.trim()!==''}))R.push(r);return R;
}
async function readXlsx(buf){
  var F=await unzip(buf);
  var wb=await getText(F,'xl/workbook.xml');if(!wb)throw new Error('Struktur .xlsx tidak dikenali.');
  var wd=xml(wb),sh=wd.getElementsByTagName('sheet'),names=[],ids=[];
  for(var i=0;i<sh.length;i++){names.push(sh[i].getAttribute('name'));ids.push(sh[i].getAttribute('r:id')||sh[i].getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships','id'))}
  var rels=await getText(F,'xl/_rels/workbook.xml.rels'),rm={};
  if(rels){var rd=xml(rels).getElementsByTagName('Relationship');for(i=0;i<rd.length;i++)rm[rd[i].getAttribute('Id')]=rd[i].getAttribute('Target')}
  var ss=[],sst=await getText(F,'xl/sharedStrings.xml');
  if(sst){var si=xml(sst).getElementsByTagName('si');for(i=0;i<si.length;i++){var ts=si[i].getElementsByTagName('t'),s='';for(var j=0;j<ts.length;j++){if(ts[j].parentNode.nodeName==='rPh')continue;s+=ts[j].textContent}ss.push(s)}}
  var out={SheetNames:names,Sheets:{}};
  for(i=0;i<names.length;i++){
    var tg=rm[ids[i]]||('worksheets/sheet'+(i+1)+'.xml');tg=tg.replace(/^\//,'');if(!/^xl\//.test(tg))tg='xl/'+tg;
    var sx=await getText(F,tg);var rows=[];
    if(sx){var cs=xml(sx).getElementsByTagName('c');
      for(j=0;j<cs.length;j++){var c=cs[j],ref=c.getAttribute('r');if(!ref)continue;
        var ri=parseInt(ref.replace(/^[A-Z]+/,''),10)-1,ci=colIdx(ref),t=c.getAttribute('t'),v=c.getElementsByTagName('v')[0],val='';
        if(t==='s')val=v?ss[+v.textContent]||'':'';
        else if(t==='inlineStr'){var is=c.getElementsByTagName('t');for(var k=0;k<is.length;k++)val+=is[k].textContent}
        else val=v?v.textContent:'';
        (rows[ri]||(rows[ri]=[]))[ci]=val}}
    out.Sheets[names[i]]={__rows:rows}
  }
  return out;
}
var X={
  readAsync:async function(buf,o){
    var d=new Uint8Array(buf);
    if(d[0]===0x50&&d[1]===0x4b)return readXlsx(buf);
    if(d[0]===0xD0&&d[1]===0xCF)throw new Error('Format .xls lama tidak didukung offline. Simpan ulang sebagai .xlsx atau .csv.');
    return {SheetNames:['Sheet1'],Sheets:{Sheet1:{__rows:parseCSV(dec.decode(d))}}};
  },
  read:function(buf){
    var d=new Uint8Array(buf);if(d[0]===0x50&&d[1]===0x4b)throw new Error('Gunakan XLSX.readAsync untuk .xlsx');
    return {SheetNames:['Sheet1'],Sheets:{Sheet1:{__rows:parseCSV(dec.decode(d))}}};
  },
  utils:{
    sheet_to_json:function(ws,o){var R=(ws.__rows||[]).map(function(r){var a=[];for(var i=0;i<(r?r.length:0);i++)a.push(r&&r[i]!==undefined?r[i]:(o&&o.defval!==undefined?o.defval:''));return a});
      for(var i=0;i<R.length;i++)if(!R[i])R[i]=[];return R},
    aoa_to_sheet:function(a){return {__rows:a}},
    book_new:function(){return {SheetNames:[],Sheets:{}}},
    book_append_sheet:function(wb,ws,n){wb.SheetNames.push(n);wb.Sheets[n]=ws}
  },
  write:function(wb){
    var n=wb.SheetNames[0],rows=wb.Sheets[n].__rows,L=function(i){var s='';i++;while(i>0){var m=(i-1)%26;s=String.fromCharCode(65+m)+s;i=Math.floor((i-1)/26)}return s};
    var esc=function(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')};
    var sd='';rows.forEach(function(r,i){sd+='<row r="'+(i+1)+'">';r.forEach(function(v,j){sd+=typeof v==='number'?'<c r="'+L(j)+(i+1)+'"><v>'+v+'</v></c>':'<c r="'+L(j)+(i+1)+'" t="inlineStr"><is><t>'+esc(v)+'</t></is></c>'});sd+='</row>'});
    var parts={
      '[Content_Types].xml':'<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>',
      '_rels/.rels':'<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>',
      'xl/workbook.xml':'<?xml version="1.0" encoding="UTF-8"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="'+esc(n).slice(0,31)+'" sheetId="1" r:id="rId1"/></sheets></workbook>',
      'xl/_rels/workbook.xml.rels':'<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/></Relationships>',
      'xl/worksheets/sheet1.xml':'<?xml version="1.0" encoding="UTF-8"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>'+sd+'</sheetData></worksheet>'};
    var T=null;function crc(b){if(!T){T=[];for(var i=0;i<256;i++){var c=i;for(var k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;T[i]=c>>>0}}var c2=0xFFFFFFFF;for(var j=0;j<b.length;j++)c2=T[(c2^b[j])&255]^(c2>>>8);return (c2^0xFFFFFFFF)>>>0}
    var chunks=[],cd=[],off=0;
    function p32(a,v){a.push(v&255,v>>>8&255,v>>>16&255,v>>>24&255)}function p16(a,v){a.push(v&255,v>>>8&255)}
    Object.keys(parts).forEach(function(name){
      var nb=enc.encode(name),db=enc.encode(parts[name]),cr=crc(db),h=[];
      p32(h,0x04034b50);p16(h,20);p16(h,0);p16(h,0);p16(h,0);p16(h,0x21);p32(h,cr);p32(h,db.length);p32(h,db.length);p16(h,nb.length);p16(h,0);
      chunks.push(new Uint8Array(h),nb,db);
      var c=[];p32(c,0x02014b50);p16(c,20);p16(c,20);p16(c,0);p16(c,0);p16(c,0);p16(c,0x21);p32(c,cr);p32(c,db.length);p32(c,db.length);p16(c,nb.length);p16(c,0);p16(c,0);p16(c,0);p16(c,0);p32(c,0);p32(c,off);
      cd.push(new Uint8Array(c),nb);off+=h.length+nb.length+db.length;
    });
    var cs=cd.reduce(function(a,b){return a+b.length},0),e=[];p32(e,0x06054b50);p16(e,0);p16(e,0);p16(e,cd.length/2);p16(e,cd.length/2);p32(e,cs);p32(e,off);p16(e,0);
    var all=chunks.concat(cd,[new Uint8Array(e)]),len=all.reduce(function(a,b){return a+b.length},0),out=new Uint8Array(len),p=0;
    all.forEach(function(b){out.set(b,p);p+=b.length});return out;
  },
  parseCSV:parseCSV,mini:true
};
window.XLSX=X;
})();
