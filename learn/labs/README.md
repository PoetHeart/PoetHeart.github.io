# 从数值核对到模型比较

在解压后的目录执行以下命令。建议使用 CPython 3.14 的独立环境。安装依赖需要联网，运行脚本无需下载数据。Windows 将 .venv/bin/python 换成 .venv/Scripts/python.exe。

```sh
python3.14 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python study.py > my-results.json
```

用文本编辑器并排打开 my-results.json 与 results.json。先对照环境、样本计数和划分，再检查浮点误差。参考环境为 macOS arm64 CPU、Python 3.14.7、NumPy 2.5.5、SciPy 1.18.1、scikit-learn 1.10.0，完整依赖见 requirements.txt。不同数值库可能给出略有差异的末位，保留差异并说明原因。

## 分章练习

[完整实验包](https://poetheart.github.io/learn/labs.zip)中，examples/01.py 至 09.py 与教材九章对应。导学在 01.py 开头。用 .venv/bin/python examples/01.py 运行第一章，打开 example-results.txt 对照实际运行输出。个别例子只做断言，正常运行时不会打印数值。每段代码可独立执行。先尝试预测结果，再改动一个参数，解释输出为何变化。

notebooks/ 中的九份 Jupyter Notebook 包含推导、练习、解答和参考输出。可用支持 Jupyter 的编辑器打开，选择装有 requirements.txt 依赖的 Python 内核。若需要从零安装本地笔记本界面，可在解压目录执行以下命令。只运行 .py 文件无需安装这两个可选工具。

```sh
.venv/bin/python -m pip install jupyterlab ipykernel
.venv/bin/python -m jupyterlab notebooks
```

仅查看 Notebook 中的已保存输出不等于复现实验。先重启内核、从上到下执行，再对照输出。第九章的完整实验在 study.py，分章代码只核对其中的关键步骤。除特别标明实测、论文数字或内置数据集外，例子均使用教学构造的数据。

## 1 · 历史论文的局部数值复现

[Fisher (1936) 原文](https://doi.org/10.1111/j.1469-1809.1936.tb02137.x) 表 II 与第 182 页。以 [scikit-learn 的 Iris 数据](https://scikit-learn.org/stable/modules/generated/sklearn.datasets.load_iris.html) 中 setosa 和 versicolor 各 50 行重算四维均值与判别方向。按萼长、萼宽、瓣长、瓣宽排序，先对每组分别中心化，再把两组离差矩阵的交叉乘积相加。以组间均值差为右端求解方程，使首项系数归一。最大系数绝对差约 0.000105，保留该误差，核对阈值为 0.0002。整组用于复算原表，没有独立测试集。改用表 IV 列出的中间逆矩阵重算并归一，四舍五入至四位小数后与原文一致，详见 via_table_IV。若改用其他版本的数据，请先核对原始表和数据勘误。这里只讨论数学与测量结果。

## 2 · 模拟订单的小规模验证

以种子 519 生成独立订单，距离服从 1–30 km 的均匀分布，负载为独立标准正态量。延迟的对数几率为 −3 + 0.085 × 距离 + 0.9 × 负载。按顺序切为 1400、500、500 单，假定上段标签在下一段开始前已齐。训练集拟合缩放和逻辑回归，验证集在 0.05 至 0.95、间隔 0.05 的网格选阈值，平局选最小者。成本为误报 1，漏报 5。比较训练集阳性率常数、仅距离和双特征，另设一个**违规对照**，故意放入未来标签，禁止部署。单次测试输出 AUC、Brier 均方概率误差和成本。固定已训练模型，用同一批测试行索引重采样 2000 次（种子 513），取双特征相对常数每单成本差的 2.5% 与 97.5% 分位点。独立同分布假设用于教学，区间不含重新训练的不确定性。若要验证负载漂移，预先写明改变负载分布的规则，另造一批未来订单，不要再以这批测试数据调参。

在输出中检查 orders.both_validation_counts，按阈值逐个计算 FP + 5 × FN。锁定阈值后再看 orders.models.both.test_counts，四格之和应为 500。输出 mean_cost_change 表示双特征减常数，教材所说的“节省”是相反数。练习代码把差值按大小分组排列，重新抽样的有限次结果可以稍有差异。

## 3 · 注意力的原理验证

对照 [Vaswani 等 (2017) §3.2.1](https://arxiv.org/abs/1706.03762)，用一个 query 和三个键检验因果掩码，再用步长 0.00001 的双侧有限差分检查梯度，误差需小于 0.0000001。将第三个 value 从 100 改为 0，确认输出保持不变。移除掩码后原断言应失败。这里只有一个前向算子与梯度检查，不涉及翻译训练或论文基准分数。
