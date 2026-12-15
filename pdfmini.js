/* pdfmini.js — penulis PDF kecil, kompatibel sebagian dengan jsPDF (untuk NAME DESK). Offline, tanpa CDN.
   By Indra Setiawan · PGA & SHE Dept. Mendukung: Helvetica / Helvetica-Bold, garis, kotak, teks (rotasi, rata), A4. */
(function(){
'use strict';
var WB=[278, 333, 474, 556, 556, 889, 722, 238, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 333, 333, 584, 584, 584, 611, 975, 722, 722, 722, 722, 667, 611, 778, 722, 278, 556, 722, 611, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 333, 278, 333, 584, 556, 333, 556, 611, 556, 611, 556, 333, 611, 611, 278, 278, 556, 278, 889, 611, 611, 611, 611, 389, 556, 333, 611, 556, 778, 556, 556, 500, 389, 280, 389, 584, 556, 556, 611, 278, 556, 500, 1000, 556, 556, 333, 1000, 667, 333, 1000, 611, 611, 611, 611, 278, 278, 500, 500, 350, 556, 1000, 333, 1000, 556, 333, 944, 611, 500, 667, 556, 333, 556, 556, 556, 556, 280, 556, 333, 737, 370, 556, 584, 556, 737, 333, 400, 584, 556, 556, 333, 611, 556, 278, 333, 556, 365, 556, 834, 834, 834, 611, 722, 722, 722, 722, 722, 722, 1000, 722, 667, 667, 667, 667, 278, 278, 278, 278, 722, 722, 778, 778, 778, 778, 778, 584, 778, 722, 722, 722, 722, 667, 667, 611, 556, 556, 556, 556, 556, 556, 889, 556, 556, 556, 556, 556, 278, 278, 278, 278, 611, 611, 611, 611, 611, 611, 611, 584, 611, 611, 611, 611, 611, 556, 611, 556],WR=[278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 278, 278, 584, 584, 584, 556, 1015, 667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278, 278, 278, 469, 556, 333, 556, 556, 500, 556, 556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500, 334, 260, 334, 584, 556, 556, 556, 222, 556, 333, 1000, 556, 556, 333, 1000, 667, 333, 1000, 556, 611, 556, 556, 222, 222, 333, 333, 350, 556, 1000, 333, 1000, 500, 333, 944, 556, 500, 667, 556, 333, 556, 556, 556, 556, 260, 556, 333, 737, 370, 556, 584, 556, 737, 333, 400, 584, 556, 556, 333, 556, 537, 278, 333, 556, 365, 556, 834, 834, 834, 611, 667, 667, 667, 667, 667, 667, 1000, 722, 667, 667, 667, 667, 278, 278, 278, 278, 722, 722, 778, 778, 778, 778, 778, 584, 778, 722, 722, 722, 722, 667, 667, 611, 556, 556, 556, 556, 556, 556, 889, 500, 556, 556, 556, 556, 278, 278, 278, 278, 556, 556, 556, 556, 556, 556, 556, 584, 611, 556, 556, 556, 556, 500, 556, 500];
var K=72/25.4;
function PDF(o){
  o=o||{};this.unit=o.unit||'mm';this.orient=o.orientation||'portrait';this.pages=[];this.cur=null;
  this.fs=16;this.bold=false;this.tc='0 g';this.dc='0 G';this.fc='1 g';this.lw=.2;this.dash='[] 0 d';
  this._newPage(o.format||'a4',this.orient);
}
function norm(a,b,c){ // gray atau rgb (0-255) -> 0..1
  var f=function(v){return (Math.max(0,Math.min(255,v))/255).toFixed(3)};
  return b===undefined?[f(a)]:[f(a),f(b),f(c)];
}
PDF.prototype={
  _newPage:function(fmt,orient){
    var w=210,h=297; if(Array.isArray(fmt)){w=fmt[0];h=fmt[1]}
    if(orient==='landscape'&&w<h){var t=w;w=h;h=t}
    this.cur={w:w,h:h,ops:[]};this.pages.push(this.cur);this.pw=w;this.ph=h;
  },
  addPage:function(fmt,orient){this._newPage(fmt||'a4',orient||this.orient);return this},
  _o:function(s){this.cur.ops.push(s)},
  setFont:function(n,s){this.bold=/bold/i.test(s||'')||/bold/i.test(n||'');return this},
  setFontSize:function(s){this.fs=s;return this},
  setTextColor:function(a,b,c){var v=norm(a,b,c);this.tc=v.join(' ')+(v.length===1?' g':' rg');return this},
  setDrawColor:function(a,b,c){var v=norm(a,b,c);this.dc=v.join(' ')+(v.length===1?' G':' RG');return this},
  setFillColor:function(a,b,c){var v=norm(a,b,c);this.fc=v.join(' ')+(v.length===1?' g':' rg');return this},
  setLineWidth:function(w){this.lw=w;return this},
  setLineDashPattern:function(arr,ph){
    this.dash=(arr&&arr.length?'['+arr.map(function(x){return (x*K).toFixed(3)}).join(' ')+'] '+((ph||0)*K).toFixed(3):'[] 0')+' d';return this},
  _w:function(ch){var c=ch.charCodeAt(0);if(c>255)c=63;if(c<32)c=32;return (this.bold?WB:WR)[c-32]||556},
  getTextWidth:function(t){t=String(t);var s=0;for(var i=0;i<t.length;i++)s+=this._w(t[i]);return s/1000*this.fs/K},
  line:function(x1,y1,x2,y2){
    this._o('q '+this.dc+' '+(this.lw*K).toFixed(3)+' w '+this.dash+' '+(x1*K).toFixed(3)+' '+((this.ph-y1)*K).toFixed(3)+' m '+(x2*K).toFixed(3)+' '+((this.ph-y2)*K).toFixed(3)+' l S Q');return this},
  rect:function(x,y,w,h,style){
    var op=style==='F'?'f':style==='FD'||style==='DF'?'B':'S';
    this._o('q '+this.fc+' '+this.dc+' '+(this.lw*K).toFixed(3)+' w '+this.dash+' '+(x*K).toFixed(3)+' '+((this.ph-y-h)*K).toFixed(3)+' '+(w*K).toFixed(3)+' '+(h*K).toFixed(3)+' re '+op+' Q');return this},
  text:function(t,x,y,o){
    o=o||{};t=String(t);var w=this.getTextWidth(t);
    if(o.align==='center')x-=w/2;else if(o.align==='right')x-=w;
    var a=(o.angle||0)*Math.PI/180,c=Math.cos(a),s=Math.sin(a);
    if(o.angle){ // pusat rotasi = titik (x,y) setelah rata; sama seperti jsPDF: teks mulai dari (x,y) lalu berputar
      x=o.align==='center'?x+w/2:o.align==='right'?x+w:x;
      var dx=o.align==='center'?-w/2:o.align==='right'?-w:0; x+=dx*c; y-=dx*s;
    }
    var esc=''; for(var i=0;i<t.length;i++){var ch=t.charCodeAt(i);if(ch>255)ch=63;var g=String.fromCharCode(ch);esc+=(g==='('||g===')'||g==='\\')?'\\'+g:(ch<32?' ':g)}
    this._o('BT /F'+(this.bold?2:1)+' '+this.fs+' Tf '+this.tc+' '+c.toFixed(5)+' '+s.toFixed(5)+' '+(-s).toFixed(5)+' '+c.toFixed(5)+' '+(x*K).toFixed(3)+' '+((this.ph-y)*K).toFixed(3)+' Tm ('+esc+') Tj ET');return this},
  _build:function(){
    var objs=[],self=this;
    function add(s){objs.push(s);return objs.length}
    add('<< /Type /Catalog /Pages 2 0 R >>'); add(''); // 1,2
    var f1=add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
    var f2=add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
    var kids=[];
    this.pages.forEach(function(p){
      var cs=p.ops.join('\n');
      var cid=add('<< /Length '+cs.length+' >>\nstream\n'+cs+'\nendstream');
      var pid=add('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+(p.w*K).toFixed(2)+' '+(p.h*K).toFixed(2)+'] /Resources << /Font << /F1 '+f1+' 0 R /F2 '+f2+' 0 R >> >> /Contents '+cid+' 0 R >>');
      kids.push(pid+' 0 R');
    });
    objs[1]='<< /Type /Pages /Kids ['+kids.join(' ')+'] /Count '+kids.length+' >>';
    var out='%PDF-1.4\n',offs=[];
    objs.forEach(function(o,i){offs.push(out.length);out+=(i+1)+' 0 obj\n'+o+'\nendobj\n'});
    var xr=out.length;
    out+='xref\n0 '+(objs.length+1)+'\n0000000000 65535 f \n'+offs.map(function(o){return ('0000000000'+o).slice(-10)+' 00000 n \n'}).join('');
    out+='trailer\n<< /Size '+(objs.length+1)+' /Root 1 0 R /Info << /Producer (NAME DESK - PGA & SHE Dept) >> >>\nstartxref\n'+xr+'\n%%EOF';
    var u=new Uint8Array(out.length);for(var i=0;i<out.length;i++)u[i]=out.charCodeAt(i)&255;return u;
  },
  output:function(type){var u=this._build();return type==='blob'?new Blob([u],{type:'application/pdf'}):u.buffer},
  save:function(n){var a=document.createElement('a');a.href=URL.createObjectURL(this.output('blob'));a.download=n||'dokumen.pdf';document.body.appendChild(a);a.click();setTimeout(function(){a.remove()},1500)}
};
window.jspdf={jsPDF:PDF,mini:true};
})();
