import {F,O,n,txt,line,dot,grid,arrow,teal,red,blue,muted} from './pen.js'
import {seq,r,cap,strip,chip,trace,total} from './c-art.js'

const K=[[1,0],[1,1],[4,4]]
function evalHead(a,b,v){
 const scores=K.map(([x,y],j)=>j===2?-Infinity:(a*x+b*y)/Math.SQRT2)
 const ex=scores.map(s=>Math.exp(s-Math.max(...scores)))
 const weights=ex.map(x=>x/total(ex))
 return {weights,out:total(weights.map((x,i)=>x*v[i]))}
}
const scalar=b=>2+6/(1+Math.exp(-b/Math.SQRT2))
export default {
 title:'用两条独立路径检查注意力梯度',
 params:[O('axis','扰动坐标',1,[[0,'第一坐标 a'],[1,'第二坐标 b']]),O('h','差分步长',.00001,[[.1,'10⁻¹'],[.001,'10⁻³'],[.00001,'10⁻⁵'],[.0000001,'10⁻⁷'],[.000000001,'10⁻⁹']]),O('v','被遮罩的值',100,[[0,'0'],[100,'100'],[10000,'10,000']])],
 frames({axis,h,v}){
  const V=[2,8,v],{weights:w,out:o}=evalHead(1,1,V)
  const ds=w.map((p,j)=>p*(V[j]-o)),grad=[0,1].map(i=>total(ds.map((x,j)=>x*K[j][i]))/Math.SQRT2)
  const f=d=>evalHead(1+(axis?0:d),1+(axis?d:0),V).out
  const g=grad[axis],lo=f(-h),hi=f(h),fd=(hi-lo)/(2*h),error=Math.abs(g-fd),diff=o-scalar(1)
  const tag=axis===1&&h===1e-5&&v===100?'原实验参数':'改参试算'
  const chain=k=>cap(['屏蔽第三个位置，逐行归一化','每项贡献等于权重乘以值','分数梯度  ·  权重乘以偏差'][k])+
   strip(V,74,408,36,i=>i===2?muted:teal)+
   seq(3,j=>arrow(104+136*j,102,104+136*j,181,j===2?muted:blue)+chip(104+136*j,141,110,'p '+n(w[j],5),j===2?muted:blue,16,29))+
   strip(k===0?['可见','可见','屏蔽']:(k===1?V.map((x,i)=>w[i]*x):ds).map(x=>n(x,6)),211,408,36,j=>j===2?muted:k===2&&j===0?red:teal)
  const X=t=>238+153*t,Y=y=>138-(y-o)/h*85
  const slopes=cap('以 q 为中心  ·  横轴以 h 为单位')+line(38,138,442,138,muted,1,'3 4')+line(238,50,238,238,muted,1,'3 4')+
    trace(t=>f(h*t),-1.08,1.08,X,Y,teal,4)+line(X(-1),Y(lo),X(1),Y(hi),blue,2,'4 4')+
    seq(3,i=>dot(X(i-1),Y(f((i-1)*h)),7,i===1?teal:blue,'white')+txt(X(i-1),252,['−h','0','+h'][i]))
  const comp=cap(tag+'  ·  结果保留 10 位小数')+
    seq(3,j=>txt(34,73+58*j,['解析梯度','中心差分','绝对误差'][j],muted,17,'start')+
     chip(313,73+58*j,232,j===2?error.toExponential(4):[g,fd][j].toFixed(10),j===2?(error<=1e-7?teal:red):blue))+
    cap(error<=1e-7?'误差在 10⁻⁷ 容差内':'误差超出 10⁻⁷，检查步长',245,error<=1e-7?teal:red)
  return [
   F('固定可见位置',r`s=Kq/\sqrt{2},\quad s_3\gets-\infty`,'取 q = (1, 1)，前两项键为 (1, 0)、(1, 1)。第三项只参与遮罩检查。改变它的值，不应影响输出或梯度。',chain(0),{'第一权重':w[0],'第二权重':w[1],'第三权重':w[2]},false,'p'),
   F('对照独立标量公式',r`o=2+\frac{6}{1+\exp(-b/\sqrt 2)}`,'两项有效分数都有 a/√2，归一化后抵消。单独写出仅含 b 的函数，与完整三项实现对照，可避免两条路径共用同一遮罩错误。',chain(1),{'三项实现':o,'标量公式':scalar(1),'绝对差':Math.abs(diff)},false,'o'),
   F('收拢求和',r`\sum_i v_i p_i(\delta_{ij}-p_j)=p_j(v_j-o)`,'把 softmax 的局部导数乘以各个值。第一项在 i = j 时留下 vⱼpⱼ，第二项提出 pⱼ，剩下的加权和正是输出。',chain(2),{'分数梯度 1':ds[0],'分数梯度 2':ds[1],'分数梯度 3':ds[2]},false,'p_j'),
   F('回传给查询',r`\nabla_qo=K^\top[p\odot(v-o)]/\sqrt{2}`,'第一坐标同时改变两个有效分数，贡献相消。第二坐标只影响第二个有效键，因而保留正梯度。',cap('键矩阵  ·  高亮所选坐标')+grid(K,62,59,68,49,(i,j)=>i<2&&j===axis)+seq(3,i=>arrow(212,84+i*49,285,84+i*49,i===2?muted:teal)+chip(368,84+i*49,142,n(ds[i]*K[i][axis]/Math.SQRT2,7),i===2?muted:teal))+cap('相加得 '+n(g,9),246),{'第一坐标':grad[0],'第二坐标':grad[1]},false,'\\nabla_q o'),
   F('从两侧等距扰动',r`g_h=\frac{o(q+he_j)-o(q-he_j)}{2h}`,'仅移动选定坐标，固定其余变量。两点相距 2h，蓝色割线给出中心差分。图中纵轴也按 h 放大，便于观察微小的输出变化。',slopes,{'步长':h,'左侧值':lo,'右侧值':hi,'中心差分':fd},true,'h'),
   F('检查误差量级',r`\epsilon=|g_h-\partial_{q_j}o|`,tag+'。步长过大带来截断误差，过小会放大相近浮点数相减的舍入误差。浏览器末位可能与 Python 略有差异。只核验当前单头算子。',comp,{'输出':o,'解析梯度':g,'中心差分':fd,'绝对误差':error},false,'\\epsilon')
  ]
 }
}
