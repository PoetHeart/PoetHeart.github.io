import {mark} from './b-art.js'
import {F,P,O,n,txt,line,box,dot,path,arrow,ink,teal,red,blue,muted,pale} from './pen.js'

const T=String.raw, x=[2,3,7,6,5]
function convolve(a,s){
  const y=[]
  for(let i=0;i<a.length-1;i+=s)y.push(a[i+1]-a[i])
  return y
}
export default {
  title:'两层滑窗为什么会看到三个采样点？',
  params:[P('window','查看第几个输出',1,1,4,1),O('layers','层数',2,[[1,'一层'],[2,'两层']]),O('stride','每层步幅 s',1,[[1,'1'],[2,'2']])],
  frames({window,layers,stride:s}){
    const a=convolve(x,s), b=convolve(a,s), out=layers===1?a:b,index=Math.min(out.length,window)-1
    const first=Math.min(a.length,window)-1,start=first*s,second=index*s
    const ix=layers===1?[index]:[second,second+1], shown=out[index]
    const field=[...new Set(ix.flatMap(i=>[i*s,i*s+1]))]
    const row=(values,j,on,init=false)=>{
      const y=47+85*j, col=[teal,blue,red][j]
      return txt(25,y,['输入','一层','二层'][j],muted,16)+values.map((v,i)=>{
        const u=270+(i-(values.length-1)/2)*77
        return mark('sample'+j+'-'+i,box(u-31,y-21,62,42,on.includes(i)?col:pale))+txt(u,y,init&&!on.includes(i)?'·':v,on.includes(i)?'white':ink,20)
      }).join('')
    }
    const view=stage=>{
      const pos=(i,len)=>270+(i-(len-1)/2)*77
      const join=(j,i,src,dst,c)=>[0,1].map(k=>arrow(pos(i*s+k,src.length),70+85*j,pos(i,dst.length)+(k?8:-8),109+85*j,c,2)).join('')
      const later=stage>=3,active=later?ix:[stage===0?0:first]
      const inputs=later?field:[active[0]*s,active[0]*s+1]
      let g=row(x,0,inputs)+row(a,1,active,stage<2)
      for(const i of active)g+=join(0,i,x,a,teal)
      if(later&&layers===2)g+=row(b,2,[index])+join(1,index,a,b,blue)
      else g+=txt(265,205,stage<2?'左项 × (−1)　＋　右项 × 1':'每个窗口复用同一对权重',muted,17)
      return g+txt(260,261,later?`原始采样点　${inputs.map(i=>i+1).join('、')}`:'所有读数均以毫伏计',ink,16)
    }
    const status=window>out.length?`本设置只有 ${out.length} 项输出，已显示最后一项。`:''
    return [
      F('固定互相关核',T`y_0=(-1)\cdot2+1\cdot3=1`,'按互相关的约定保留核的顺序。无填充、无偏置，滑窗向右做相邻差，正结果代表局部读数上升。',view(0),{'核宽':2,'首项 / 毫伏':a[0]},false,'y_0'),
      F('移动窗口',T`y_{${first}}=x_{${start+1}}-x_{${start}}=${a[first]}`,'公式从下标 0 起。每移动一次，窗口起点前进 s 个采样点，核的两个数不变。'+(window>a.length?'当前选择超出首层长度，显示最后一项。':''),view(1),{'步幅':s,'首层第几项':first+1,'结果 / 毫伏':a[first]},false,'s'),
      F('数完整窗口',T`N_1=\left\lfloor\frac{5-2}{${s}}\right\rfloor+1=${a.length}`,'最后一个窗口必须完整落在输入内。步幅从 1 改成 2 时，中间一些相邻差不会被计算。',view(2),{'第一层 / 毫伏':a.join('，'),'长度':a.length},false,'N_1'),
      F(layers===2?'叠加第二层':'定位单层输出',layers===2?T`z_{${index}}=y_{${second+1}}-y_{${second}}=${shown}`:T`y_{${index}}=${shown}`,
        status+(layers===1?'当前仅一层，每个结果来自两个输入采样点。':s===1?'第二层的两个输入来自相邻窗口，中间的原始采样点同时进入两项，去重后只剩三个。':'第一层步幅为 2，两个相邻窗口不再重合。第二层同时依赖四个不同采样点。'),view(3),{'第几项':index+1,'读数 / 毫伏':shown,'原始点数':field.length},true,'x'),
      F('沿连线向上追溯',layers===1?T`r_1=1+(2-1)=2`:s===1?T`z_t=x_{t+2}-2x_{t+1}+x_t`:T`z_0=(x_3-x_2)-(x_1-x_0)`,
        '这里两层间不加激活。'+(layers===1?'第一层跨度为 2。':'相邻首层输出之间前进 s 个原始位置，所以末层感受野跨度为 2 + s。')+status,view(4),{'第一层 / 毫伏':a.join('，'),'末层 / 毫伏':out.join('，'),'末层长度':out.length,'感受野跨度':field.at(-1)-field[0]+1},false,'x')
    ]
  }
}
