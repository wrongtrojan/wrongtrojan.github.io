---
title: "参数估计"
slug: "estimator-theorem"
date: 2026-12-28
draft: false
weight: 6
tags: ["统计", "估计量", "MLE"]
series: ["概率论与数理统计"]
series_order: 6
---

## Model

### Point Estimator

考虑一个参数模型，假设总体分布属于一个已知的分布族：

$$
\mathcal D=\{P_\theta:\theta\in\Theta\}
$$

其中：

- $\mathcal D$：已知的分布族。
- $\theta\in\Theta$：未知参数，可以是标量，也可以是向量。
- $\Theta$：参数空间。

现在从总体中抽取一组独立同分布（i.i.d.）样本：

$$
X_1,X_2,\ldots,X_n\overset{i.i.d.}{\sim}P_{\theta_0}
$$

其中 $\theta_0$ 表示真实但未知的参数，需要根据观测到的样本构造一个统计量：

$$
\hat\theta=\hat\theta(X_1,\ldots,X_n)
$$

来估计真实参数 $\theta_0$。

### Evaluation

> 在构造得到估计量后，需要对该统计量估计真实参数的准确性进行评价。

#### Consistency

相合性（Consistency）刻画估计量在渐近意义下的准确性，即当样本量 $n\to\infty$ 时，估计量是否依概率收敛到真实参数：

$$
\hat\theta_n\xrightarrow{P}\theta_0
$$

#### MSE

**Bias**

偏差（Bias）即为估计量的期望与真实参数之间的差值：

$$
\operatorname{Bias}(\hat\theta)
=
E_{\theta_0}[\hat\theta]-\theta_0
$$

如果：

$$
E_{\theta_0}[\hat\theta]=\theta_0
$$

则称该估计量为无偏估计量（Unbiased Estimator）。

**Variance**

除了偏差之外，统计量的波动情况也很重要。

$$
\operatorname{Var}(\hat\theta)
=
E_{\theta_0}\left[
(\hat\theta-E_{\theta_0}[\hat\theta])^2
\right]
$$

用于评价统计量在其期望附近的波动情况。

**MSE**

均方误差（Mean Squared Error, MSE）综合了 Bias 和 Variance：

$$
\begin{aligned}
\operatorname{MSE}(\hat\theta)
&=E_{\theta_0}[(\hat\theta-\theta_0)^2]\\
&=\operatorname{Bias}(\hat\theta)^2
+\operatorname{Var}(\hat\theta)
\end{aligned}
$$

即估计量与真实参数之间平方距离的期望。

### Confidence Interval

> 上述是点估计模型。除此之外，还可以考虑构造一个随机区间，使得在重复抽样的意义下，该区间以一定的概率覆盖真实参数。

设总体分布属于参数模型：

$$
\mathcal D=\{P_\theta:\theta\in\Theta\}
$$

从总体中抽取独立同分布样本：

$$
X_1,\ldots,X_n\overset{i.i.d.}{\sim}P_{\theta_0}
$$

构造两个依赖于样本的统计量 $L(X_1,\ldots,X_n)$ 和 $U(X_1,\ldots,X_n)$，使得：

$$
P_{\theta_0}\left(
L(X_1,\ldots,X_n)
\leq \theta_0
\leq U(X_1,\ldots,X_n)
\right)=1-\alpha
$$

则称区间：

$$
[L(X_1,\ldots,X_n),U(X_1,\ldots,X_n)]
$$

为参数 $\theta_0$ 的 $1-\alpha$ 置信区间（Confidence Interval），其中：

- $L$：置信区间下限。
- $U$：置信区间上限。
- $1-\alpha$：置信水平（Confidence Level）。
- $\alpha$：显著性水平（Significance Level）。

**核心思想：** 在重复抽样的意义下，按照同一方法构造的置信区间，有 $1-\alpha$ 的概率覆盖真实参数。

#### Construction

置信区间通常通过构造枢轴量（Pivotal Quantity）得到。

设 $Q(X_1,\ldots,X_n;\theta)$ 是一个包含未知参数 $\theta$ 的统计量，且其分布不依赖于未知参数。

若能够找到常数 $a,b$，使得：

$$
P(a\leq Q(X_1,\ldots,X_n;\theta)\leq b)
=1-\alpha
$$

则可以通过不等式变换，将未知参数 $\theta$ 单独留在中间，得到置信区间。

---

## M Estimator

> M 估计将参数估计问题转换为一个优化问题，核心思想是利用样本构造一个反映参数对数据解释能力的目标函数，再求解函数的极大值点。

### Estimator

假设 $X_1,X_2,\ldots,X_n$ 独立同分布于真实总体分布 $P_{\theta_0}$，给定单个观测的目标函数 $m(x;\theta)$，定义总体目标函数和样本目标函数：

$$
M(\theta)=E_{\theta_0}[m(X;\theta)]
$$

$$
M_n(\theta)
=
\frac{1}{n}\sum_{i=1}^n m(X_i;\theta)
$$

则 M 估计量 $\hat\theta_n$ 定义为：

$$
\hat\theta_n
=
\arg\max_{\theta\in\Theta}M_n(\theta)
$$

即通过寻找使 $M_n(\theta)$ 最大的参数值构造估计量。

### Consistency

若要求 M 估计量能够良好地估计真实参数 $\theta_0$，则一般需要满足相合性：

$$
\hat\theta_n\xrightarrow{P}\theta_0
$$

通常需要以下三个条件：

1. **目标分离（Identification / Separation）**

   对任意 $\epsilon>0$，存在 $\Delta_\epsilon>0$，使得：

   $$
   \Delta_\epsilon
   =
   M(\theta_0)
   -
   \sup_{\|\theta-\theta_0\|\geq\epsilon}M(\theta)
   >0
   $$

2. **一致收敛（Uniform Convergence）**

   $$
   D_n
   =
   \sup_{\theta\in\Theta}
   |M_n(\theta)-M(\theta)|
   \xrightarrow{P}0
   $$

3. **近似最大化（Approximate Maximization）**

   $$
   M_n(\hat\theta_n)
   \geq
   M_n(\theta_0)-r_n
   $$

   其中 $r_n\xrightarrow{P}0$。精确的全局最大化解自然满足该条件。

其中：

1. 目标分离可以由参数空间紧致、$M(\theta)$ 连续且在 $\theta_0$ 处具有唯一最大值等条件保证。
2. 一致收敛可以通过有限点控制整个参数空间得到。例如，若 $\Theta$ 是紧集，$m(X;\theta)$ 关于 $\theta$ 满足统一 Lipschitz 条件，且在有限个参数点处满足大数定律所需的可积性条件，则可以利用有限网格证明一致收敛。

综合上述条件，可以得到 M 估计量的相合性：

$$
\hat\theta_n\xrightarrow{P}\theta_0
$$

---

## MLE

> 最大似然估计（Maximum Likelihood Estimation, MLE）中的目标函数为似然函数或对数似然函数。

### Likelihood Function

先考察一组候选参数 $\theta_j\in\Theta$，对单个样本 $X_i=x_i$ 的解释能力，即：

$$
f(x_i;\theta_j)
$$

$f(x_i;\theta_j)$ 越大，意味着以 $\theta_j$ 为参数的分布 $P_{\theta_j}$ 在该点附近分配的概率密度越大。

于是考察候选参数对联合样本的解释能力，构造似然函数：

$$
L(\theta;X_1,\ldots,X_n)
=
\prod_{i=1}^n f(X_i;\theta)
$$

使似然函数最大的 $\theta$ 记为 $\hat\theta_{\mathrm{MLE}}$，即最大似然估计量。

为了方便求导运算，通常对似然函数取对数，得到对数似然函数：

$$
\begin{aligned}
l(\theta;X_1,\ldots,X_n)
&=\log L(\theta;X_1,\ldots,X_n)\\
&=\sum_{i=1}^n\log f(X_i;\theta)
\end{aligned}
$$

### MLE Estimator

基于 M 估计框架：

$$
\boxed{
\hat\theta_{\mathrm{MLE}}
=
\arg\max_{\theta\in\Theta}
l(\theta;X_1,\ldots,X_n)
}
$$

得到最大似然估计量。

### Equivariance

等变性（Equivariance）表明，当真实分布的参数 $\theta$ 经过函数变换得到 $\tau=g(\theta)$ 时，在适当条件下，MLE 估计量相应地变换为：

$$
\hat\tau_{\mathrm{MLE}}
=
g(\hat\theta_{\mathrm{MLE}})
$$

即先对参数进行 MLE 估计，再进行函数变换，与直接对变换后的参数进行 MLE 估计具有相同的结果。

### Consistency

> MLE 估计量的相合性可以建立在 M 估计的相合性理论上。

依循 M 估计量中的定义：

$$
M(\theta)
=
E_{\theta_0}[\log f(X;\theta)]
=
\int \log f(x;\theta)f(x;\theta_0)\,dx
$$

$$
M_n(\theta)
=
\frac{1}{n}\sum_{i=1}^n\log f(X_i;\theta)
$$

**目标分离**

首先证明 $M(\theta)$ 在 $\theta_0$ 处取唯一最大值，即：

$$
M(\theta)-M(\theta_0)\leq 0
$$

*Proof:*

利用不等式 $\log x\leq x-1$：

$$
\begin{aligned}
M(\theta)-M(\theta_0)
&=
E_{\theta_0}\left[
\log\frac{f(X;\theta)}{f(X;\theta_0)}
\right]\\
&\leq
E_{\theta_0}\left[
\frac{f(X;\theta)}{f(X;\theta_0)}-1
\right]\\
&=
\int [f(x;\theta)-f(x;\theta_0)]\,dx\\
&=0
\end{aligned}
$$

其中假设不同参数对应的密度具有共同支持集，并满足上述积分条件。

当：

$$
f(x;\theta)=f(x;\theta_0)
\quad\text{几乎处处成立}
$$

时等号成立。唯一性由参数模型的可识别性（Identifiability）保证，即不同参数对应不同的总体分布。

**一致收敛**

需要由一些额外的正则条件来保证，比较经典的充分条件包括：

1. $X_1,\ldots,X_n$ 独立同分布。
2. 参数空间 $\Theta$ 是紧集。
3. 对几乎所有的 $x$，$\log f(x;\theta)$ 关于 $\theta$ 连续。
4. 存在一个可积的包络函数 $F(x)$，使得：

   $$
   \sup_{\theta\in\Theta}
   |\log f(x;\theta)|
   \leq F(x)
   $$
其中：

   $$
   E_{\theta_0}[F(X)]<\infty
   $$

在这些条件下，可以由一致大数定律得到：

$$
\sup_{\theta\in\Theta}
|M_n(\theta)-M(\theta)|
\xrightarrow{P}0
$$

**近似最大化**

若 $\hat\theta_{\mathrm{MLE}}$ 是对数似然函数的精确全局最大化解，则：

$$
M_n(\hat\theta_{\mathrm{MLE}})
\geq M_n(\theta_0)
$$

因此近似最大化条件自然成立。

综合上述条件，即可得到 MLE 估计量的相合性：

$$
\hat\theta_{\mathrm{MLE}}
\xrightarrow{P}\theta_0
$$

### Asymptotic Normality

> MLE 不一定是有限样本无偏估计量，但在适当的正则条件下通常具有渐近正态性。下面研究其渐近波动情况。

#### Fisher Information

首先引入 Fisher 信息量：

$$
I(\theta_0)
=
E_{\theta_0}\left[
\left(
\left.
\frac{\partial}{\partial\theta}
\log f(X;\theta)
\right|_{\theta=\theta_0}
\right)^2
\right]
$$

称：

$$
\operatorname{Score}(X;\theta_0)
=
\left.
\frac{\partial}{\partial\theta}
\log f(X;\theta)
\right|_{\theta=\theta_0}
$$

为得分函数（Score Function），刻画对数概率密度函数在 $\theta_0$ 附近对参数变化的敏感程度。

在适当的正则条件下，有：

$$
E_{\theta_0}[\operatorname{Score}(X;\theta_0)]=0
$$

因而：

$$
I(\theta_0)
=
\operatorname{Var}_{\theta_0}
[\operatorname{Score}(X;\theta_0)]
$$

除此之外，还可以得到：

$$
E_{\theta_0}\left[
\left.
\frac{\partial^2}{\partial\theta^2}
\log f(X;\theta)
\right|_{\theta=\theta_0}
\right]
=
-I(\theta_0)
$$

即 Fisher 信息量也可以表示为对数似然函数二阶导数期望的相反数。该性质被用于证明正则条件下 MLE 的渐近正态性。

#### Asymptotic Normality

在一定正则条件下，有：

$$
\boxed{
\sqrt n(\hat\theta_{\mathrm{MLE}}-\theta_0)
\xrightarrow{d}
N\left(0,I(\theta_0)^{-1}\right)
}
$$

*Proof:*

由极大似然估计的一阶条件：

$$
M_n'(\hat\theta_n)=0
$$

在真实参数 $\theta_0$ 处对 $M_n'(\hat\theta_n)$ 作 Taylor 展开：

$$
0
=
M_n'(\theta_0)
+
(\hat\theta_n-\theta_0)M_n''(\tilde\theta_n)
$$

其中 $\tilde\theta_n$ 介于 $\hat\theta_n$ 与 $\theta_0$ 之间。

整理得：

$$
\sqrt n(\hat\theta_n-\theta_0)
=
-\frac{\sqrt n M_n'(\theta_0)}
{M_n''(\tilde\theta_n)}
$$

首先关注分子：

$$
M_n'(\theta_0)
=
\frac{1}{n}\sum_{i=1}^n
\left.
\frac{\partial}{\partial\theta}
\log f(X_i;\theta)
\right|_{\theta=\theta_0}
$$

由：

$$
E_{\theta_0}[\operatorname{Score}(X;\theta_0)]=0
$$

$$
\operatorname{Var}_{\theta_0}
[\operatorname{Score}(X;\theta_0)]
=
I(\theta_0)
$$

以及中心极限定理得到：

$$
\sqrt n M_n'(\theta_0)
\xrightarrow{d}
N(0,I(\theta_0))
$$

再关注分母。

由 MLE 的相合性：

$$
\hat\theta_n\xrightarrow{P}\theta_0
$$

由于 $\tilde\theta_n$ 介于 $\hat\theta_n$ 与 $\theta_0$ 之间，因此：

$$
\tilde\theta_n\xrightarrow{P}\theta_0
$$

在适当的正则条件下，由局部一致大数定律及连续性：

$$
\begin{aligned}
M_n''(\tilde\theta_n)
&=
\frac{1}{n}\sum_{i=1}^n
\left.
\frac{\partial^2}{\partial\theta^2}
\log f(X_i;\theta)
\right|_{\theta=\tilde\theta_n}\\
&\xrightarrow{P}
E_{\theta_0}\left[
\left.
\frac{\partial^2}{\partial\theta^2}
\log f(X;\theta)
\right|_{\theta=\theta_0}
\right]\\
&=-I(\theta_0)
\end{aligned}
$$

于是由 Slutsky 定理得到：

$$
\begin{aligned}
\sqrt n(\hat\theta_n-\theta_0)
&=
-\frac{\sqrt n M_n'(\theta_0)}
{M_n''(\tilde\theta_n)}\\
&\xrightarrow{d}
N\left(0,\frac{1}{I(\theta_0)}\right)
\end{aligned}
$$

因此：

$$
\boxed{
\sqrt n(\hat\theta_n-\theta_0)
\xrightarrow{d}
N\left(0,I(\theta_0)^{-1}\right)
}
$$

#### A Counterexample

需要注意的是，MLE 的渐近正态性并非无条件成立。下面研究一个典型反例。

设：

$$
X_1,\ldots,X_n
\overset{i.i.d.}{\sim}U(0,\theta),
\qquad \theta>0
$$

其概率密度函数为：

$$
f(x;\theta)
=
\frac{1}{\theta}
\mathbf 1_{\{0\leq x\leq\theta\}}
$$

似然函数为：

$$
\begin{aligned}
L_n(\theta)
&=\prod_{i=1}^n f(X_i;\theta)\\
&=\frac{1}{\theta^n}
\mathbf 1_{\{X_{(n)}\leq\theta\}}
\end{aligned}
$$

其中：

$$
X_{(n)}=\max\{X_1,\ldots,X_n\}
$$

由于似然函数在 $\theta\geq X_{(n)}$ 时随 $\theta$ 增大而减小，因此得到：

$$
\boxed{
\hat\theta_n=X_{(n)}
}
$$

**相合性**

对于任意 $0<\epsilon<\theta$：

$$
\begin{aligned}
P_{\theta}(|\hat\theta_n-\theta|>\epsilon)
&=P(X_{(n)}<\theta-\epsilon)\\
&=\left(\frac{\theta-\epsilon}{\theta}\right)^n
\end{aligned}
$$

当 $n\to\infty$ 时：

$$
P_{\theta}(|\hat\theta_n-\theta|>\epsilon)
\to 0
$$

因此：

$$
\hat\theta_n\xrightarrow{P}\theta
$$

MLE 是一致估计量。

**渐近分布**

考虑：

$$
\begin{aligned}
P\left(n(\theta-\hat\theta_n)>t\right)
&=P\left(X_{(n)}<\theta-\frac{t}{n}\right)\\
&=\left(1-\frac{t}{n\theta}\right)^n\\
&\longrightarrow e^{-t/\theta},
\qquad t\geq 0
\end{aligned}
$$

于是：

$$
n(\theta-\hat\theta_n)
\xrightarrow{d}
\operatorname{Exp}\left(\frac{1}{\theta}\right)
$$

等价地：

$$
n(\hat\theta_n-\theta)
\xrightarrow{d}
-\operatorname{Exp}\left(\frac{1}{\theta}\right)
$$

因此，该 MLE 的收敛速度为 $n$，而不是常规的 $\sqrt n$，其极限分布也不是正态分布。

具体而言：

$$
\sqrt n(\hat\theta_n-\theta)
\xrightarrow{P}0
$$

所以它不具有非退化的渐近正态极限。

该反例说明：MLE 的相合性并不意味着渐近正态性。这里参数 $\theta$ 决定了分布的支持集，违反了经典渐近正态性定理所需的正则条件。

### Efficiency

> 研究清楚估计量的偏差和波动性后，可以进一步引入效率（Efficiency）的概念，用于刻画估计量的方差或 MSE 表现。

#### Cramér-Rao Lower Bound

对于满足适当正则条件的无偏估计量，其方差存在下界：

$$
\operatorname{Var}(\hat\theta)
\geq
\frac{1}{nI(\theta_0)}
$$

其中 $I(\theta)$ 是单个样本的 Fisher 信息量：

$$
I(\theta_0)
=
E_{\theta_0}\left[
\left(
\left.
\frac{\partial}{\partial\theta}
\log f(X;\theta)
\right|_{\theta=\theta_0}
\right)^2
\right]
$$

对于函数变换情形，若 $\hat g$ 是 $g(\theta)$ 的无偏估计量，即：

$$
E_\theta[\hat g]=g(\theta)
$$

则 Cramér-Rao 下界推广为：

$$
\boxed{
\operatorname{Var}(\hat g)
\geq
\frac{[g'(\theta)]^2}{nI(\theta)}
}
$$

当无偏估计量的方差达到 Cramér-Rao 下界时，称其为有效估计量（Efficient Estimator）。

由上面渐近正态性的分析，在正则条件下，MLE 的渐近协方差达到相应的渐近信息下界，因此具有渐近有效性。

#### Sufficiency

> 对于一个一般的无偏估计量，一个待研究的问题是如何改进它，使其方差更小。为此，我们先介绍充分统计量。

设 $X_1,\ldots,X_n$ 是来自参数分布 $f(x;\theta)$ 的样本。如果在给定统计量 $T(X)$ 后，样本的条件分布不再依赖于未知参数 $\theta$，即：

$$
P_\theta(X\in A\mid T(X))
$$

不依赖于 $\theta$，则称统计量 $T(X)$ 为充分统计量（Sufficient Statistic）。

对于离散或具有相应条件密度的情形，可以用因子分解定理判断充分性：

$$
f(x_1,\ldots,x_n;\theta)
=
h(x_1,\ldots,x_n)g(T(x),\theta)
$$

其中 $h$ 不依赖于 $\theta$，而参数相关的信息全部通过 $T(X)$ 表达。

充分统计量可以理解为对原始样本的一种信息压缩：在不丢失关于参数的信息的前提下，用更简单的统计量代替整个样本。

**Exponential Families**

指数族是一类重要的参数分布模型。许多常见的概率分布，如 Bernoulli、Binomial、Poisson、Normal 和 Exponential 分布，都属于指数族。

如果一个参数分布族可以写成如下形式：

$$
f(x;\theta)
=
h(x)\exp\left(\eta(\theta)T(x)-B(\theta)\right)
$$

则称其为**单参数指数族**。

其中：

- $h(x)$：只依赖于样本 $x$，不依赖于参数 $\theta$；
- $\eta(\theta)$：自然参数（Natural Parameter）；
- $T(x)$：自然统计量（Natural Statistic）；
- $B(\theta)$：对数配分函数（Log-partition Function），用于保证概率密度或概率质量函数的归一化。

对于独立同分布样本 $X_1,\ldots,X_n$，联合密度可以写为：

$$
\begin{aligned}
f(x_1,\ldots,x_n;\theta)
&=\prod_{i=1}^n h(x_i)
\exp\left(
\eta(\theta)\sum_{i=1}^n T(x_i)-nB(\theta)
\right)
\end{aligned}
$$

由因子分解定理可知：

$$
\boxed{
T_n(X)=\sum_{i=1}^n T(X_i)
}
$$

是充分统计量，称为自然充分统计量（Natural Sufficient Statistic）。

#### Rao-Blackwell Theorem

> 接下来介绍利用充分统计量改进一个已有的无偏估计量的方法。

设 $\hat\theta$ 是参数 $\theta$ 的无偏估计量，$T(X)$ 是充分统计量，定义改进后的估计量：

$$
\hat\theta_{\mathrm{RB}}
=
E[\hat\theta\mid T(X)]
$$

则有：

$$
E[\hat\theta_{\mathrm{RB}}]
=
E[E[\hat\theta\mid T(X)]]
=
E[\hat\theta]
=
\theta
$$

因此，改进后的估计量仍然无偏。

并且由全方差公式：

$$
\begin{aligned}
\operatorname{Var}(\hat\theta)
&=
E[\operatorname{Var}(\hat\theta\mid T)]\\
&\quad+
\operatorname{Var}(E[\hat\theta\mid T])\\
&\geq
\operatorname{Var}(E[\hat\theta\mid T])
\end{aligned}
$$

得到：

$$
\operatorname{Var}(\hat\theta_{\mathrm{RB}})
\leq
\operatorname{Var}(\hat\theta)

$$

即对原估计量在充分统计量条件下取条件期望，可以得到一个方差不更大的无偏估计量。这种改进称为 Rao-Blackwellization。

---

## Z Estimator

> Z 估计通过构造总体估计方程，并利用样本数据求解方程来估计未知参数。

### Estimator

设 $X_1,\ldots,X_n$ 独立同分布于总体分布 $P_{\theta_0}$，给定一个估计函数：

$$
\psi(X;\theta)\in\mathbb R^p
$$

假设真实参数满足总体估计方程：

$$
E_{\theta_0}[\psi(X;\theta_0)]=0
$$

定义总体估计方程：

$$
\Psi(\theta)
=
E_{\theta_0}[\psi(X;\theta)]
$$

利用样本均值构造经验估计方程：

$$
\Psi_n(\theta)
=
\frac{1}{n}\sum_{i=1}^n\psi(X_i;\theta)
$$

Z 估计量 $\hat\theta_n$ 定义为该方程的解：

$$
\Psi_n(\hat\theta_n)=0
$$

即：

$$
\frac{1}{n}\sum_{i=1}^n
\psi(X_i;\hat\theta_n)=0
$$

其中，$\psi(X;\theta)$ 称为估计函数（Estimating Function）。

### Consistency

> Z 估计量的相合性，核心在于样本估计方程的解能够逼近总体估计方程的解。

通常依赖以下三个条件：

1. **总体估计方程**

   定义总体估计方程：

   $$
   \Psi(\theta)=E_{\theta_0}[\psi(X;\theta)]
   $$

   其唯一解为真实参数 $\theta_0$，即：

   $$
   \Psi(\theta)=0
   \iff
   \theta=\theta_0
   $$

2. **样本估计方程**

   定义样本估计方程：

   $$
   \Psi_n(\theta)
   =
   \frac{1}{n}\sum_{i=1}^n\psi(X_i;\theta)
   $$

   其解为 Z 估计量：

   $$
   \Psi_n(\hat\theta_n)=0
   $$

3. **一致收敛**

   样本估计方程一致逼近总体估计方程，即在适当的参数空间上：

   $$
   \sup_{\theta\in\Theta}
   \|\Psi_n(\theta)-\Psi(\theta)\|
   \xrightarrow{P}0
   $$

在适当的连续性、紧性和解的稳定性等正则条件下，可以得到：

$$
\boxed{
\hat\theta_n\xrightarrow{P}\theta_0
}
$$

即 Z 估计量具有相合性。

---

## Method of Moments

> 矩估计（Method of Moments, MOM）通过令样本矩等于对应的总体矩，构造参数估计量，是一种特殊的 Z 估计。

### Estimator

设总体分布 $P_\theta$ 的前 $k$ 阶原点矩为：

$$
\mu_j(\theta)
=
E_\theta[X^j],
\qquad j=1,\ldots,k
$$

对应的样本矩为：

$$
\hat\mu_j
=
\frac{1}{n}\sum_{i=1}^nX_i^j
$$

矩估计的基本思想是令样本矩等于总体矩：

$$
\frac{1}{n}\sum_{i=1}^nX_i^j
=
E_\theta[X^j],
\qquad j=1,\ldots,k
$$

通过求解上述方程组，得到参数估计量：

$$
\hat\theta_{\mathrm{MOM}}
$$

