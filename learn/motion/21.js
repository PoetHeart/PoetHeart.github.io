import {F,P,O,n,txt,line,box,dot,arrow,ink,teal,red,blue,muted,pale} from './pen.js'

const T=String.raw
export default {
  title:'同一个权重用了两次，梯度怎样合并？',
  params:[O('shared','计算图',0,[[0,'单元 + ReLU'],[1,'两处共享权重']]),P('w','权重 W',1,-1,2,.05),
    O('eps','差分步长 ε',.0001,[[.0001,'0.0001'],[.01,'0.01'],[.1,'0.1']])],
  frames({shared,w,eps}){
    const x=2,y=5,v=shared?w:3, a=w*x,h=shared?a:Math.max(0,a),z=v*h,delta=z-y,l=delta**2/2
    const gate=shared||a>0?1:0, g1=delta*v*gate*x,g2=delta*h,g=shared?g1+g2:g1
    const loss=u=>((shared?u*u*x:3*Math.max(0,u*x))-y)**2/2
    const fm=loss(w-eps),fp=loss(w+eps),fd=(fp-fm)/(2*eps), kink=!shared&&Math.abs(w)<=eps
    const graph=s=>{
      const xs=[49,176,303,430], labels=['输入 x','隐藏 h','输出 z','损失 ℓ'],vals=[x,h,z,l]
      let out=txt(240,20,s<3?'前向 · 从输入到损失':'反向 · 从损失到各个权重',s<3?teal:red,17)
      xs.forEach((u,i)=>{
        const seen=i<=s+1
        out+=box(u-40,52,80,60,seen?pale:'#f5f6f2',seen?teal:'none')+
          txt(u,69,labels[i],muted,16)+txt(u,94,seen?n(vals[i],4):'·',seen?ink:muted,18,'middle',650)
        if(i>0)out+=arrow(xs[i-1]+42,82,u-42,82,seen?teal:muted,2)
      })
      const x1=112,x2=239
      out+=txt(x1,46,'× W',blue,16)+txt(x2,46,shared?'× W':'× v',blue,16)
      if(s<3)return out+txt(240,157,['第一处乘法','第二处乘法','与目标比较'][s],blue)+
        box(45,186,390,58,pale)+txt(240,215,[shared?`h = ${n(w)} × 2 = ${n(h)}`:`h = ReLU(${n(a)}) = ${n(h)}`,`z = ${n(v)} × ${n(h)} = ${n(z)}`,`(${n(z)} − 5)² / 2 = ${n(l,7)}`][s],ink,20)
      out+=arrow(430,121,303,121,red,3)+txt(367,145,'δ = '+n(delta),red)
      if(s>3)out+=arrow(303,121,176,121,red,3)+arrow(239,128,239,162,blue)+txt(239,181,`δh = ${n(g2)}`,blue)
      if(s>4)out+=arrow(176,121,112,121,red,3)+arrow(112,128,112,162,blue)+txt(101,181,'梯度 '+n(g1),blue)
      if(s>=5){
        out+=arrow(x1,197,shared?170:112,220,teal,2)
        if(shared)out+=arrow(x2,197,185,220,teal,2)
        out+=box(35,224,410,42,teal)+txt(240,245,shared?`合流　${n(g1)} + (${n(g2)}) = ${n(g)}`:`只对 W 求导　∂ℓ/∂W = ${n(g)}`,'white',18)
      }
      return out
    }
    const diff=txt(240,24,'固定输入，沿同一个参数对称移动',muted)+
      line(48,134,432,134,muted,2)+[fm,l,fp].map((q,i)=>{
        const u=90+i*150,dy=65*(l-q)/(Math.max(Math.abs(l-fm),Math.abs(l-fp))||1),c=i===1?teal:blue
        return line(u,134,u,134+dy,c,1,'4 4')+dot(u,134+dy,6,c)+
          txt(u,134+dy+(dy>0?20:-20),n(q,7),c,16)+txt(u,247,['W − ε','W','W + ε'][i],c,17)
      }).join('')
    return [
      F('从输入到隐藏值',shared?T`h=W x`:T`a=W x,\quad h=\max(0,a)`,
        shared?'沿用同一张样本 x = 2、目标 y = 5，把两处乘法都交给 W，省去激活层。':'偏置固定为零，输入 x = 2。先乘上 W，再把负值截断为零。保留激活前的符号，反向求导时需要它。',graph(0),{W:w,h},false,'W'),
      F('读出预测',shared?T`z=Wh=W^2x`:T`z=vh=3h`,
        shared?'第一次使用 W 改变隐藏值，第二次使用 W 改变读出。最终预测受同一个参数的两次影响。':'读出参数 v 固定在 3。以后检查 W 的梯度时，也要让 v 保持在这个数值。',graph(1),{h,'预测 z':z},false,'z'),
      F('算半平方损失',T`\ell=\tfrac12(z-5)^2=${n(l,7)}`,'预测与目标相减。平方让正、负误差都产生非负损失，系数一半会和求导得到的 2 抵消。',graph(2),{'预测 z':z,'目标':y,'损失':l},false,T`\ell`),
      F('从损失回传',T`\delta=\frac{\partial\ell}{\partial z}=z-5=${n(delta)}`,'反向先经过最外层。这个带符号的误差告诉我们，局部增加输出会让损失向哪个方向变化。',graph(3),{'损失':l,'输出梯度':delta},false,T`\delta`),
      F('拆开两处乘法',shared?T`\partial_{W_2}\ell=\delta h,\quad \partial_h\ell=\delta W_2`:T`\partial_v\ell=\delta h,\quad\partial_h\ell=\delta v`,
        shared?'暂时把两处乘法的参数写作 W₁ 和 W₂。计算 W₂ 的局部贡献时，要把 h 视作固定输入。':'固定隐藏值时，预测对 v 的变化率为 h。若继续向隐藏层走，预测对 h 的变化率则为 v。',graph(4),{'第二处贡献':g2,'隐藏值梯度':delta*v},false,'h'),
      F(shared?'两条路径汇合':'通过激活开关',shared?T`\partial_W\ell=\delta W x+\delta h=2Wx(z-y)`:T`\partial_W\ell=\delta v\,\mathbf{1}_{a>0}\,x`,
        shared?'改变 W 会同时改变 W₁ 与 W₂，两条路径都要计入。直接对 W²x 求导也得到 2Wx。':'从损失沿乘法和 ReLU 逐边相乘。激活前大于 0 才通过梯度，恰好等于 0 时本例约定取 0。第二处乘法的 v 是独立参数。',graph(5),{'第一处贡献':g1,'第二处贡献':g2,'W 的梯度':g},true,T`\partial_W\ell`),
      F('独立差分核对',T`\frac{\ell(W+\varepsilon)-\ell(W-\varepsilon)}{2\varepsilon}\approx ${n(fd,6)}`,
        kink?'扰动区间触及 ReLU 折点。两边斜率可能不同，中心差分不能据此判定反传出错。':shared?'在两处同时加减 ε。这里损失是四次函数，中心差分有二阶截断误差，可缩小步长比较。':'在同一个线性激活区间内，损失至多是二次函数。中心差分应和反传一致，只留计算舍入误差。',diff,{'预测 z':z,'损失':l,'解析梯度':g,'中心差分':fd},false,T`\varepsilon`)
    ]
  }
}
