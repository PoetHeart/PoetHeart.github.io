import {F,P,O,n,txt,line,box,dot,path,arrow,ink,teal,red,blue,muted,pale} from './pen.js'

const T=String.raw
export default {
  title:'加上残差，为什么两项输出都变成零？',
  params:[O('sum','归一化对象',1,[[1,'残差和 x + F(x)'],[0,'原输入 x']]),
    O('eps','稳定项 ε',.00001,[[.00001,'0.00001'],[.01,'0.01'],[1,'1'],[0,'0（边界）']])],
  frames({sum,eps}){
    const u=sum?[3,3]:[2,4],mean=(u[0]+u[1])/2,d=u.map(x=>x-mean),v=(d[0]**2+d[1]**2)/2,den=Math.sqrt(v+eps)
    const out=d.map(x=>den?x/den:'未定义')
    const node=(x,y,text,c)=>box(x-62,y-23,124,46,c)+txt(x,y,text,'white',17)
    const route=s=>txt(240,24,'同一个词元 · 两个特征',muted,17)+node(78,139,'x = (2, 4)',ink)+
      arrow(141,126,178,76,teal)+node(240,76,'保留 (2, 4)',teal)+
      arrow(141,152,178,202,blue)+node(240,202,'F = (1, −1)',blue)+
      (s?arrow(302,76,357,118,teal)+arrow(302,202,357,160,blue)+dot(380,139,30,ink)+txt(380,139,'+', 'white',21)+
        txt(380,198,'(3, 3)',ink,20):'')+txt(240,255,s?'相同位置的特征一一相加':'变换支路与原输入形状相同',muted,16)
    const values=s=>{
      const X=x=>243+72*x
      let g=txt(240,26,sum?'归一化对象　(3, 3)':'归一化对象　(2, 4)',ink,18)+line(243,56,243,191,muted,1,'4 4')
      d.forEach((val,i)=>{
        const y=83+i*69,c=i?blue:teal
        const k=s<4?val:out[i]
        g+=txt(40,y,'特征 '+(i+1),c,16)
        if(typeof k==='number'){
          g+=line(243,y,X(k),y,c,5)+dot(X(k),y,7,c,'white')+txt(450,y,n(k,6),c,17,'end')
        }else g+=txt(416,y,'未定义',red,17)
      })
      return g+txt(240,202,s<4?'中心化后的差值':'归一化后的读数',muted,16)+
        box(55,223,370,44,den?pale:'#fbe3dd')+txt(240,245,s===2?`均值 ${mean}　方差 ${v}`:den?`共同分母　√(${v} + ${n(eps,5)}) ≈ ${n(den,6)}`:'分母为零，请增加 ε',den?teal:red,17)
    }
    return [
      F('保留原输入',T`x=(2,4),\quad F(x)=(1,-1)`,'输入一路直接传递，另一路经过变换。本例给出该点的变换结果，两条路径的输出维数一致。',route(0),{'特征数':2,'变换结果':'(1, −1)'},false,'x'),
      F('合并两条路径',T`x+F(x)=(2+1,4-1)=(3,3)`,'第一项加 1，第二项减 1，刚好相等。输入和变换结果各自有变化，它们的和却可能没有特征间差异。',route(1),{'特征一':3,'特征二':3},false,'F(x)'),
      F('沿特征计算方差',T`\mu=3,\quad v=\tfrac{(${d[0]})^2+(${d[1]})^2}{2}=${v}`,sum?'现在选取残差和。两项减去均值都为零，方差也为零。LayerNorm 在同一词元内除以特征数 2。':'改用原输入。两项围绕均值 3 对称，相差 −1 与 1，方差为 1。此处只比较读取不同向量的统计量。',values(2),{'均值':mean,'方差':v},true,'v'),
      F('检查分母',T`\sqrt{v+\varepsilon}=\sqrt{${v}+${n(eps,5)}}`,den?'加入非负稳定项后检查分母。正 ε 可以保护零方差输入，分子若为零，输出仍为零。':'方差和 ε 同时为零，分母为零。这里不能把 0/0 填成 0，须选择正的 ε 才能继续计算。',values(3),{'方差':v,'稳定项':eps,'分母':den},false,T`\varepsilon`),
      F('读取两项结果',den?T`\hat x_j=\frac{u_j-\mu}{\sqrt{v+\varepsilon}}`:T`\frac{0}{\sqrt{0+0}}\quad\text{未定义}`,
        den?'设缩放参数均为 1，平移均为 0。'+(sum?'两项都落在均值上，结果恰为 (0,0)。切到原输入观察差异。':'ε 很小时结果接近 (−1,1)。增大 ε，读数幅度会变小。'):'当前输入无法定义归一化结果。把 ε 调回正数，或改看原输入的非零方差。',values(4),{'均值':mean,'方差':v,'输出一':out[0],'输出二':out[1]},false,T`\hat x`)
    ]
  }
}
