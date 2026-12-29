import {mark} from './b-art.js'
import {F,P,O,n,txt,line,box,dot,path,arrow,ink,teal,red,blue,muted,pale} from './pen.js'

const T=String.raw
export default {
  title:'两条直线怎样组合成异或？',
  params:[P('x','输入 x₁',1,0,2,.25),P('y','输入 x₂',0,0,2,.25),O('relu','激活',1,[[1,'ReLU'],[0,'恒等映射']])],
  frames({x,y,relu}){
    const d=x-y,act=t=>relu?Math.max(0,t):t,h=act(d),k=act(-d),z=h+k
    const circuit=s=>{
      let g=txt(60,26,'输入',muted)+txt(230,26,s>1?'隐藏值':'相反的差',muted)+txt(416,26,'求和',muted)
      for(const [i,u] of [x,y].entries()){
        const v=85+i*112,c=i?blue:teal,r=i?k:h
        g+=box(12,v-25,96,50,pale)+txt(60,v,`x${i?'₂':'₁'} = ${n(u)}`,ink,17)
        if(s>=1)g+=arrow(110,v,168,v,c,2)+arrow(110,282-v,168,v,c,1.5,'4 5')+
          box(170,v-25,120,50,s>1&&r===0?pale:c)+txt(230,v,s>1?`h${i?'₂':'₁'} = ${n(r)}`:n(i?-d:d),s>1&&r===0?ink:'white',18)
        if(s>=3)g+=arrow(293,v,377,141,r===0?muted:c,r===0?1:3)
      }
      if(s>=3)g+=dot(416,141,32,ink)+txt(416,141,n(z),'white',20)
      return g+txt(240,251,s<2?'同路乘正一，交叉乘负一':relu?'负值截断，保留非负部分':'去掉截断，正负差值相消',muted,16)
    }
    const plane=()=>{
      const X=v=>48+103*v,Y=v=>236-103*v
      let g=box(48,30,206,206,pale,'none',0)
      if(relu)g+=path('M48 30H202.5L48 184.5Z M254 236H99.5L254 81.5Z',blue,1,'#dce7fc')
      for(const a of [0,1,2])g+=txt(X(a),255,a,muted,16)+txt(29,Y(a),a,muted,16)
      g+=txt(279,255,'x₁',ink,16,'start')+txt(29,13,'x₂',ink,16)
      for(const [i,[a,b]] of [[0,0],[0,1],[1,0],[1,1]].entries()){
        const value=act(a-b)+act(b-a)
        g+=dot(X(a),Y(b),8,value?blue:teal,'white')+txt(368,62+i*37,`(${a}, ${b})   →   ${value}`,value?blue:teal,18)
      }
      return g+mark('input',dot(X(x),Y(y),12,'none',red))+txt(368,225,'红圈 · 当前输入',red,16)
    }
    return [
      F('选择两路输入',T`x=(${x},${y})^\top`,'输入是两个数值。先看二元输入，再把滑块调到连续数值，观察分类规则怎样延伸。',circuit(0),{'输入一':x,'输入二':y},false,'x'),
      F('交换相减顺序',T`a_1=x_1-x_2,\quad a_2=x_2-x_1`,'两组权重方向相反，偏置均为零。两个差值相加必为零，因此若直接求和就失去了输入之间的差异。',circuit(1),{'第一路':d,'第二路':-d},false,'a_1'),
      F('激活各支路',relu?T`h_i=\max(0,a_i)`:T`h_i=a_i`,relu?'ReLU 逐个截断负数。当输入不同，只有差值为正的分支保留数值。':'恒等映射直接交给下一层，负差值被完整保留。',circuit(2),{'隐藏值一':h,'隐藏值二':k},false,'h_i'),
      F('合并输出',relu?T`z=h_1+h_2=|x_1-x_2|`:T`z=(x_1-x_2)+(x_2-x_1)=0`,relu?'若 x₁ 更大就只取第一路，反之只取第二路。两者相等时均为零。因此总和恰好等于绝对差。':'两路符号相反，恰好相消。去掉非线性后，这组参数会把所有输入都映为零。',circuit(3),{'隐藏值一':h,'隐藏值二':k,'输出':z},true,'z'),
      F('检查异或真值表',T`\hat y=\mathbf{1}_{z\ge0.5}`,relu?'蓝色区域的输出至少为 0.5，绿色区域低于阈值。四个二元点恰好构成异或。连续输入下分数可超过 1，不能直接作为概率。':'所有输入的预测都是 0，四个二元点中有两个无法分对。切回 ReLU 观察两条分界。',plane(),{'输出':z,'预测类':+(z>=.5),'二元点输出':relu?'0，1，1，0':'0，0，0，0'},false,T`\hat y`)
    ]
  }
}
