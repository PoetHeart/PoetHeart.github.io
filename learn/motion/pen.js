// Each lesson supplies pure frames. The player owns playback and comparison state.
export const F=(name,formula,why,svg,stats,pause=false,focus='')=>({name,formula,why,svg,stats,pause,focus});
export const P=(key,label,value,min,max,step,unit='',live=false)=>({key,label,value,min,max,step,unit,live});
export const O=(key,label,value,options)=>({key,label,value,options});
export const ink='#1b332f',teal='#087660',red='#b34330',blue='#315caa',gold='#95600e',muted='#576d6a',pale='#e2efe7';
export const n=(x,d=3)=>Number.isFinite(x)?String(+x.toFixed(d)):String(x);
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export const txt=(x,y,text,color=ink,size=17,anchor='middle',weight=500)=>
  `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="${anchor}" font-weight="${weight}" dominant-baseline="central">${esc(text)}</text>`;
const dashed=d=>d?` stroke-dasharray="${d}"`:'';
export const line=(x1,y1,x2,y2,color=muted,width=2,dash='')=>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}"${dashed(dash)} stroke-linecap="round"/>`;
export function arrow(x1,y1,x2,y2,color=muted,width=2,dash=''){
  const a=Math.atan2(y2-y1,x2-x1),len=Math.min(8+width,Math.hypot(y2-y1,x2-x1)*.45);
  const side=t=>[x2-len*Math.cos(a+t),y2-len*Math.sin(a+t)].join(',');
  return line(x1,y1,x2,y2,color,width,dash)+`<polygon points="${side(.48)} ${x2},${y2} ${side(-.48)}" fill="${color}"/>`;
}
export const box=(x,y,w,h,fill=pale,stroke='none',radius=8)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${radius}" fill="${fill}" stroke="${stroke}"/>`;
export const dot=(x,y,r=6,fill=teal,stroke='none')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
export const path=(d,stroke=teal,width=3,fill='none',dash='')=>`<path d="${d}" stroke="${stroke}" stroke-width="${width}" fill="${fill}"${dashed(dash)} stroke-linecap="round" stroke-linejoin="round"/>`;
export function bars(values,labels,x=36,y=26,w=408,h=220,colors=[teal,blue,red,gold],max){
  const hi=max??Math.max(0,...values),lo=Math.min(0,...values),k=(h-44)/(hi-lo||1);
  const origin=y+22+hi*k,s=w/values.length,r=Math.min(28,s*.3);
  return line(x,origin,x+w,origin,muted,1)+values.map((v,i)=>{
    const u=x+(i+.5)*s,z=origin-v*k,c=colors[i%colors.length];
    return box(u-r,Math.min(z,origin),2*r,Math.abs(v*k),c,'none',3)+
    txt(u,z+(v<0?13:-13),n(v),ink,16)+txt(u,y+h+10,labels[i],muted,16);
  }).join('');
}
export function grid(rows,x,y,cellW,cellH,highlight=()=>false){
  return rows.map((row,i)=>row.map((v,j)=>{
    const a=x+j*cellW,b=y+i*cellH,on=highlight(i,j);
    return box(a+1,b+1,cellW-2,cellH-2,on?teal:pale,'none',4)+
      txt(a+cellW/2,b+cellH/2,n(v),on?'#fff':ink,Math.min(18,cellH*.62,(cellW-6)/Math.max(1,n(v).length*.62)));
  }).join('')).join('');
}
