import {mark} from './b-art.js'
import {F,P,O,n,txt,line,box,dot,path,arrow,ink,teal,red,blue,muted,pale} from './pen.js'

const T=String.raw
export default {
  title:'分对的样本为什么还有损失？',
  params:[P('x','新增正例 x',.4,-1,2,.1),O('lift','第二例坐标',1,[[0,'一维 x'],[1,'提升到 (x, x²)']])],
  frames({x,lift}){
    const hinge=Math.max(0,1-x)
    const margin=s=>{
      const X=u=>220+52*u
      let g=box(X(-1),53,104,162,pale,'none',0)+line(22,151,459,151,muted,1)+
        line(X(0),49,X(0),218,ink,2)+txt(220,28,'分类边界 x = 0',ink,18)
      for(const k of [-3,-1,1,4]){
        const c=k<0?blue:teal
        if(Math.abs(k)===1&&s>=1)g+=line(X(k),53,X(k),215,c,2,'5 5')
        g+=dot(X(k),151,10,c,'white')+txt(X(k),182,k,c,17)
      }
      if(s===1)g+=arrow(220,86,X(1),86,teal)+arrow(220,86,X(-1),86,blue)
      if(s>=2){
        g+=mark('new',dot(X(x),103,10,red,'white'))+line(X(x),115,X(x),146,red,1,'3 4')+txt(X(x),76,'x = '+n(x),red,17)
        if(s===3&&hinge>0)g+=arrow(X(x),103,X(1),103,red,3)
      }
      return g+txt(240,246,['蓝色为负类，绿色为正类','两条虚线相距 2 个单位','红点是新加入的正例','正例到右侧间隔线的不足量  '+n(hinge)][s],s>=2?red:muted,17)
    }
    const lifted=on=>{
      const X=u=>240+139*u,Y=u=>212-142*u
      let g=txt(240,21,on?'横轴 x　纵轴 x²':'按原数轴观察三点',ink,18)+line(45,212,435,212,muted,1)
      if(on)g+=line(240,212,240,43,muted,1)+path('M101 70 Q240 354 379 70',teal,2,'none','4 5')+
        line(45,141,435,141,red,2)+txt(59,122,'x² = ½',red,16,'start')
      for(const u of [-1,0,1]){
        const c=u?teal:blue,v=Y(on?u*u:0)
        g+=mark('lift'+u,dot(X(u),v,10,c,'white'))+mark('class'+u,txt(X(u),v-23,u?'正':'负',c,17,'middle',650))+txt(X(u),241,u,muted)
      }
      return g
    }
    return [
      F('固定分类规则',T`f(x)=wx+b=x`,'令 w = 1、b = 0，负类位于左边，正类位于右边。分类符号正确只要求 yf(x) 为正。',margin(0),{w:1,b:0},false,'f(x)'),
      F('撑开间隔',T`w-b\ge1,\ w+b\ge1\Rightarrow w\ge1`,'最近的两个样本位于 −1 和 1，两条约束相加得到 w 至少为 1。因此原四点间隔宽度 2/|w| 最大为 2。',margin(1),{'支持点数':2,'间隔宽度':2},false,'w'),
      F('加入正例',T`yf(x)=(+1)\cdot(${n(x)})=${n(x)}`,x<=0?'新正例落在分类边界上或错误一侧，保持原有分类器，计算它带来的损失。':x<1?'正例在分类边界右边，分类正确。但离边界还不够远，未满足单位间隔。':'新正例达到或超过单位间隔，满足这条约束。',margin(2),{'函数间隔':x,'达到单位间隔':x>=1?'是':'否'},true,'yf(x)'),
      F('截断到零',T`\ell=\max(0,1-yf(x))=${n(hinge)}`,'保持 w、b 固定。铰链损失按缺少的间隔计罚，超过要求也没有负损失。拖动正例跨过 1，观察红色线段。',margin(3),{x,'铰链损失':hinge},false,T`\ell`),
      F('换一组三点',T`f(0)=\tfrac12[f(-1)+f(1)]`,'新任务将两端标为正类，中间标为负类。对任一仿射分数，若两端分数都为正，中点分数也得为正，因此一维单阈值无法分开。',lifted(false),{'端点数':2,'一维线性可分':'否'},false,'f(0)'),
      F('加入平方坐标',T`\phi(x)=(x,x^2),\quad f=2x^2-1`,lift?'把样本竖直移动到抛物线上。现在一条水平直线 x² = 1/2 就能把两端与中点分开。':'这里仍显示一维坐标。把第二例切换到提升后的空间，查看平方特征如何把两个正例抬高。',lifted(lift),{'左端分数':1,'中点分数':-1,'右端分数':1},false,T`\phi(x)`),
      F('只算特征内积',T`K(x,z)=\phi(x)^\top\phi(z)=xz+x^2z^2`,'在这个显式映射下，两向量内积可以直接从原输入计算。这给出一个正半定核。示例只展示可分性，没有重新训练支持向量机。',lifted(lift),{'第一例铰链损失':hinge,'第二例分数':'1，−1，1','K(−1,1)':0},false,'K')
    ]
  }
}
