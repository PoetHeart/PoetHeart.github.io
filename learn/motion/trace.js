import {txt,line,path,dot,teal,blue,muted,ink} from './pen.js';

// A common scale is essential when the two paths have very different magnitudes.
export function trajectory(id,a,b,index){
  const config={
    'ml-07':['权重 w',2,f=>f[0].stats['起点']],
    'ml-17':['平方和 / 分钟²',3,f=>f[0].stats['平方和 / 分钟²']],
    'ml-22':['Adam 权重',3,f=>f[0].stats['初始权重']]
  }[id];
  if(!config)return '';
  const [label,start,initial]=config;
  const values=run=>[initial(run.frames),...run.frames.slice(start).map(f=>f.stats[label])];
  const A=values(a),B=values(b),n=A.length-1;
  const lo=Math.min(...A,...B),hi=Math.max(...A,...B);
  const X=i=>88+i*354/n,Y=x=>hi===lo?110:166-112*(x-lo)/(hi-lo);
  const num=x=>Math.abs(x)>9999||Math.abs(x)>0&&Math.abs(x)<.001?x.toExponential(1):String(+x.toFixed(4));
  const cursor=Math.max(0,index-start+1);
  let g=txt(14,20,label,ink,17,'start',620)+line(227,20,259,20,blue,3,'6 5')+txt(289,20,'原设置',blue,15)+line(350,20,382,20,teal,3)+txt(415,20,'新设置',teal,15);
  for(const v of hi===lo?[hi]:[lo,(hi+lo)/2,hi])g+=line(88,Y(v),442,Y(v),'#d0dbd5',1)+txt(78,Y(v),num(v),muted,15,'end');
  g+=line(X(cursor),40,X(cursor),175,'#8a6614',1.5,'3 4');
  for(const [i,arr] of [A,B].entries()){
    const c=i?teal:blue;
    g+=path(arr.map((v,j)=>(j?'L':'M')+X(j)+' '+Y(v)).join(' '),c,i?2.5:3,'none',i?'':'6 4');
    arr.forEach((v,j)=>{
      g+=dot(X(j),Y(v),(i?3:5)+(j===cursor?2:0),i?c:'white',c);
      if(!i)g+=txt(X(j),192,j?'第 '+j+' 次':'起点',muted,14);
    });
  }
  return `<div class="m-track"><svg role="img" aria-label="${label}按更新次数对比。虚线为原设置，实线为新设置。" viewBox="0 0 480 210">${g}</svg></div>`;
}
