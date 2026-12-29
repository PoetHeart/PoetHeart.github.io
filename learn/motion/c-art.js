import {txt,ink,teal,pale,box,path} from './pen.js'

export const r=String.raw
export const total=a=>a.reduce((x,y)=>x+y,0)
export const list=(count,fn)=>Array.from({length:count},(_,i)=>fn(i))
export const seq=(count,fn)=>list(count,fn).join('')
export const cap=(s,y=22,c=ink)=>txt(240,y,s,c,18,'middle',650)
export const chip=(cx,cy,w,text,c=teal,size=17,h=38)=>box(cx-w/2,cy-h/2,w,h,c,'none',7)+txt(cx,cy,text,'white',size,'middle',650)
export function strip(values,y,width=408,x=36,fill=teal,h=32){
  return values.map((v,i)=>{
    const dx=width/values.length, col=typeof fill==='function'?fill(i):fill
    return col?chip(x+(i+.5)*dx,y,dx-6,v,col,16,h):box(x+i*dx+3,y-h/2,dx-6,h,pale)+txt(x+(i+.5)*dx,y,v,ink,16)
  }).join('')
}
export function trace(fn,xmin,xmax,X,Y,c=teal,w=3,dash=''){
  return path(seq(111,i=>{const t=xmin+(xmax-xmin)*i/110;return (i?'L':'M')+X(t).toFixed(2)+' '+Y(fn(t)).toFixed(2)}),c,w,'none',dash)
}
