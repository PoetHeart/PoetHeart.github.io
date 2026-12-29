import {mark} from './b-art.js'
import {F,P,O,n,txt,line,box,dot,path,ink,teal,red,blue,muted,pale} from './pen.js'

const T=String.raw
export default {
  title:'同一张新单，最近的邻居为什么换了？',
  params:[O('scale','件数尺度',10,[[1,'原数值'],[10,'训练集尺度']]),P('x','新单距离',5,4,10,.5,'公里'),P('y','新单件数',20,16,34,1,'件')],
  frames({x,y,scale}){
    const diff=(xx,yy,s)=>(x-xx)**2+((y-yy)/s)**2
    const ds=s=>[diff(6,30,s),diff(9,21,s)],base=ds(1),scaled=ds(scale)
    const best=([a,b])=>a<=b+1e-9?'A':'B',tie=([a,b])=>Math.abs(a-b)<1e-9
    const pred=d=>best(d)==='A'?50:30
    const chart=stage=>{
      const X=z=>40+45*(z-3),Y=z=>242-(z-14)*9,D=stage>=3?scaled:base
      let s=txt(35,20,'件数',muted,16)+txt(394,260,'公里',muted,16)
      for(let j=4;j<=10;j+=2)s+=line(X(j),44,X(j),242,'#d8e3dd',1)+txt(X(j),260,j,muted,16)
      for(let j=16;j<=34;j+=6)s+=line(40,Y(j),400,Y(j),'#d8e3dd',1)+txt(21,Y(j),j,muted,16)
      // In the original axes the scaled bisector becomes almost vertical.
      const bis=(scale,c,dash)=>{const l=Math.max(3,7.5-34.5/scale**2),r=Math.min(11,7.5+31.5/scale**2),
        h=u=>25.5+scale**2*(u-7.5)/3
        return line(X(l),Y(h(l)),X(r),Y(h(r)),c,2,dash)}
      if(stage>=2)s+=bis(1,muted,'5 5')+txt(146,20,'虚线 · 原分界',muted,16)
      if(stage>=3)s+=bis(scale,teal,scale===1?'5 5':'')+txt(325,20,scale===1?'分界重合':'实线 · 新分界',teal,16)
      for(const [u,v,name,col] of [[6,30,'A',blue],[9,21,'B',red]]){
        if(stage===1||stage===3)s+=path(`M${X(x)} ${Y(y)}H${X(u)}V${Y(v)}`,col,2,'none','4 4')
        if(stage>1)s+=line(X(x),Y(y),X(u),Y(v),col,best(D)===name?4:1)
        s+=mark(name,dot(X(u),Y(v),8,col,'white'))+txt(X(u)+(x>u?-15:15),Y(v)-13,name,col,18,x>u?'end':'start',700)
      }
      return s+mark('query',dot(X(x),Y(y),9,ink,'white'))+mark('query-center',dot(X(x),Y(y),3,'white'))+
        txt(443,74,'新单',ink,16)+txt(443,100,n(x)+' km',ink,16)+txt(443,124,y+' 件',ink,16)+
        (stage>=2?box(410,162,64,52,pale)+txt(442,188,stage===5?pred(D)+'分':best(D)+' 邻',teal,16):'')
    }
    const stats=d=>({'A 距离²':d[0],'B 距离²':d[1],'预测 / 分钟':pred(d)})
    return [
      F('定位新单',T`q=(${x},${y}),\quad K=1`,'深色圆点是新单。历史 A 的坐标 (6,30)，耗时 50 分钟。B 在 (9,21)，耗时 30 分钟。横轴为公里，纵轴为件数。',chart(0),{'距离 / 公里':x,'件数':y},false,'q'),
      F('拆成两段差值',T`d_A^2=(${x}-6)^2+(${y}-30)^2`,'先沿横轴走，再沿纵轴走。两段差的平方相加，得到直接用原数值计算的距离平方。开平方保序，因此可以省去。',chart(1),{'A 横向贡献':(x-6)**2,'A 纵向贡献':(y-30)**2},false,'d_A'),
      F('原数值的邻居',T`d_A^2=${n(base[0])},\quad d_B^2=${n(base[1])}`,`等距线两侧的邻居不同。${tie(base)?'这里恰好等距，按预先固定的编号优先选 A。':'原数值选 '+best(base)+'，件数差的平方可能主导选择。'}`,chart(2),stats(base),false,'d_B'),
      F('改写距离',T`d_i^2=(x-x_i)^2+\frac{(y-y_i)^2}{${scale}^2}`,'用训练数据确定每一列的尺度。两点都减去相同均值，因此相减时均值抵消。公里尺度固定为 1。'+(scale===10?'件数差除以 10，它对距离平方的贡献缩小到原来的百分之一。':'当前保留原数值，切换训练集尺度可观察分界旋转。'),chart(3),{'件数尺度':scale,'A 纵向贡献':((y-30)/scale)**2,'B 纵向贡献':((y-21)/scale)**2},false,'d_i'),
      F('核对等距线',T`y=25.5+\frac{${scale}^2}{3}(x-7.5)`,`令两距离平方相等，展开后相同的二次项抵消，可得到图中分界。${tie(scaled)?'新单恰好落在界线上，本例按编号优先选 A。':best(base)===best(scaled)?'这张单的最近邻不变。':'最近邻已从 '+best(base)+' 换成 '+best(scaled)+'。'}`,chart(4),stats(scaled),true,'y'),
      F('读取邻居用时',T`\hat y_{${best(scaled)}}=${pred(scaled)}\ \mathrm{min}`,`原数值预测 ${pred(base)} 分钟，当前结果为 ${pred(scaled)} 分钟。图按原坐标展示，缩放后应看分界和计算值。等距固定选择 A，试试 6 公里、25 件的原数值。`,chart(5),stats(scaled),false,T`\hat y`)
    ]
  }
}
