import {F,P,O,n,txt,line,box,dot,path,arrow,ink,teal,red,blue,muted,pale} from './pen.js'
const tex=String.raw
export default {
  title:'为什么同一项惩罚对弱方向影响更大？',
  params:[P('lambda','惩罚 λ',3,0,12,.5),O('s','第二个特征值',1,[[1,'1 · 弱方向'],[0,'0 · 零方向']])],
  frames({lambda:l,s}){
    const vals=[9,s],ols=[4,s?8:0],factors=vals.map(v=>v/(v+l||1)),ridge=ols.map((v,i)=>v*factors[i])
    const unique=s>0||l>0,second=unique?ridge[1]:'不唯一'
    const stats={'强方向系数':ridge[0],'第二方向系数':second,'惩罚 λ':l}
    function draw(k){
      let svg=txt(240,22,k===0?'训练集中心化后的两个方向':k<3?'比较数据项与惩罚项':'虚线标出原系数，实线表示岭系数',ink,17)
      vals.forEach((v,i)=>{
        const y=77+97*i,c=i?blue:teal
        svg+=txt(24,y,'s = '+v,c,18,'start',650)
        if(k<3){
          const right=111+14*v
          svg+=box(111,y-15,v*14,30,c,'none',2)
          if(k>0)svg+=box(right,y-15,l*14,30,'#e8b161','none',2)
          svg+=txt(111,y+36,k===0?'最小二乘系数 '+(v?ols[i]:'不唯一'):k===1?'s + λ = '+n(v+l):'右端 s × 原系数 = '+v*ols[i],ink,16,'start')
        }else{
          const end=111+36*ridge[i]
          svg+=line(111,y,409,y,'#d5dedc',2)
          if(v)svg+=line(111,y-10,111+36*ols[i],y-10,muted,2,'6 4')
          svg+=line(111,y,end,y,c,6)+dot(end,y,6,c,'white')
          svg+=txt(453,y,n(!i||unique?ridge[i]:'—'),c,18,'end',650)
          const caption=v?'保留 '+n(factors[i]*100,2)+'%':l?'惩罚使零方向系数取 0':'零方向上的系数不唯一'
          svg+=txt(111,y+34,caption,ink,16,'start')
        }
      })
      return svg+txt(240,253,k<3?'仅惩罚斜率，截距单独恢复':k===3?'收缩量取决于方向上的信息强度':'还需在同一验证集比较预测误差',muted,16)
    }
    const detail= s?'两个方向相互正交，在各自坐标中可以独立计算。':'第二个方向对应零特征值，数据无法单独决定这一方向的最小二乘系数。'
    return [
      F('沿主轴分解',tex`X^\top Xv_j=s_jv_j`,'使用训练集均值对特征和目标中心化。'+detail,draw(0),{'特征值一':9,'特征值二':s},false,'s_j'),
      F('加入平方惩罚',tex`J=\tfrac12\|Xw-y\|^2+\tfrac{\lambda}2\|w\|^2`,'黄色部分表示新增的惩罚强度。两条轴增加相同的量，弱方向上该增量的相对占比更大。',draw(1),{'方向一曲率':9+l,'方向二曲率':s+l},false,tex`\lambda`),
      F('投影正规方程',tex`(X^\top X+\lambda I)w=X^\top y`,'对参数求导并令梯度为零。逐轴比较加惩罚前后，两边的右端向量都没有改变。',draw(2),{'右端一':36,'右端二':s*8},false,tex`X^\top y`),
      F('计算收缩比例',tex`w_j=\frac{s_j}{s_j+\lambda}\,w_{j,\mathrm{OLS}},\quad s_j>0`,'当特征值为正时，把该方向上相同的右端除以新曲率。'+(s?'分子越小，同样的 λ 使保留下来的比例越低。':l?'零方向改由正惩罚选出系数 0。':'零方向无惩罚，不能除以零。'),draw(3),{'比例一':factors[0],'比例二':s?factors[1]:'不适用'},true,tex`\frac{s_j}{s_j+\lambda}`),
      F('核对系数',s?tex`w=\left(\frac{36}{9+${n(l)}},\frac{8}{1+${n(l)}}\right)`:tex`\lambda w_2=0`,'居中后的截距不参与惩罚。即使系数明显缩小，也不能直接推断泛化误差下降，仍需在相同验证样本上比较预测。',draw(4),stats,false,'w')
    ]
  }
}
