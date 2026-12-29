import {F,P,n,txt,line,box,dot,path,arrow,ink,teal,red,blue,muted,pale} from './pen.js'
const tex=String.raw
export default {
  title:'最近的点为什么一定在垂足？',
  params:[P('v','方向斜率',1,-1,1,.1),P('scale','方向倍数',1,0,2,.25)],
  frames({v,scale:s}){
    const ok=s>0,u=s,v2=s*v,prod=3*u+v2,den=u*u+v2*v2,a=ok?prod/den:0
    const x=a*u,y=a*v2,h=x*x+y*y,r=(3-x)**2+(1-y)**2
    // Preserve right angles with uniform scaling in both coordinates.
    const xx=t=>84+47*t,yy=t=>156-47*t
    const f=k=>{
      let out=line(32,yy(0),302,yy(0))+line(xx(0),22,xx(0),260)
      for(const j of [1,2,3]) out+=txt(xx(j),yy(0)+16,j,muted,14)
      const max=Math.min(4.15,(v>=0?2.65:2.12)/(Math.abs(v)||.01))
      if(ok)out+=line(xx(-.6),yy(-.6*v),xx(max),yy(max*v),muted,2,'5 5')
      out+=arrow(xx(0),yy(0),xx(3),yy(1),blue,3)+dot(xx(3),yy(1),5,blue)
      if(k<2&&ok)out+=arrow(xx(0),yy(0),xx(u),yy(v2),teal,4)
      const t=k===1?.4:1,px=xx(x*t),py=yy(y*t)
      if(k>=1&&ok)out+=line(xx(3),yy(1),px,py,red,3,'5 4')+line(xx(0),yy(0),px,py,teal,4)+dot(px,py,7,teal,'white')
      if(ok&&k>=2&&r>.1){
        const p=[-10*x/Math.sqrt(h),10*y/Math.sqrt(h)]
        const q=[10*(3-x)/Math.sqrt(r),-10*(1-y)/Math.sqrt(r)]
        out+=path('M'+(px+p[0])+' '+(py+p[1])+' l'+q[0]+' '+q[1]+' l'+(-p[0])+' '+(-p[1]),ink,1.6)
      }
      if(k===4&&ok){
        out+=box(33,261,26*h,12,teal,'none',1)+box(33+26*h,261,26*r,12,red,'none',1)
      }
      const info=[['输入 x','(3, 1)',blue],['方向 u','('+n(u)+', '+n(v2)+')',muted],['投影 au',ok&&k>=2?'('+n(x,2)+', '+n(y,2)+')':'—',teal],['残差 x − au',ok&&k>=3?'('+n(3-x,2)+', '+n(1-y,2)+')':'—',red]]
      info.forEach(([key,val,c],i)=>out+=txt(393,27+i*57,key,c,16)+txt(393,50+i*57,val,c,17))
      return out+txt(393,256,!ok?'零方向，无法投影':k===4?n(h,2)+' + '+n(r,2)+' = 10':'坐标等比例',ok?teal:red,16)
    }
    const aText=ok?a:'未定义'
    return [
      F('指定方向',tex`x=(3,1),\ u=(${n(u)},${n(v2)})`,'蓝色向量表示统一尺度后的两项负荷。绿色向量指定投影方向。旋转方向会改变保留的信息。',f(0),{'方向内积':prod,'方向长度平方':den},false,'u'),
      F('寻找最近点',tex`D(a)=\lVert x-au\rVert^2`,ok?'沿直线选择候选点，红色虚线表示剩余差异。移动候选点，目标是让这段距离的平方最小。':'零向量的任意倍数仍为零，无法指定一条直线。',f(1),{'输入长度平方':10,'方向长度平方':den},false,'D(a)'),
      F('抵达垂足',tex`D'(a)=-2u^\top(x-au)=0`,ok?'最近点的残差与方向正交。若不正交，还能沿方向消掉一部分残差。此时二阶导数为 2‖u‖²，大于零。':'方向向量为零，无法确定投影直线。调大方向倍数后再算。',f(2),{'二阶导数':2*den,'残差内积':ok?0:'未定义'},true,'u^\\top(x-au)'),
      F('解投影系数',ok?tex`a=\frac{u^\top x}{u^\top u}=\frac{${n(prod,5)}}{${n(den,7)}}`:tex`u^\top u=0`,ok?'分母是方向的平方长度。将方向放大两倍时，系数缩小一半，投影点本身保持原位。':'分母为零，不能用这个比值决定系数。',f(3),{'系数 a':aText,'投影一':ok?x:'—','投影二':ok?y:'—'},false,'a'),
      F('核对正交分解',ok?tex`\|x\|^2=\|au\|^2+\|x-au\|^2`:tex`u=0`,ok?'展开平方时，投影和残差的交叉项为零。若只保存系数，这里红色残差所含的信息就会丢失。':'请使用非零方向。',f(4),{'投影平方':ok?h:'—','残差平方':ok?r:'—','合计':ok?h+r:'—'},false,tex`\|x\|^2`)
    ]
  }
}
