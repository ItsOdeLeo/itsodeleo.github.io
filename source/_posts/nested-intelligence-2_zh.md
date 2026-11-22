---
title: "嵌套智能（二）：先把问题问清楚"
date: 2026-11-22 22:00:00
slug: nested-intelligence-2-asking-the-questions-zh
excerpt: "把上一篇的悲观猜想拆成四个问题：链是什么结构，乐观和悲观两条路，智能怎么量，以及在下一层能做的实验。"
description: "嵌套智能第二篇：区分递归嵌套与共享迭代，梳理模拟论证、智能爆炸、智能度量等前人工作，列出接下来要回答的问题。"
lang: zh
translation_key: nested-intelligence-2-asking-the-questions
---

[上一篇](/posts/when-reality-feels-structured_zh/)最后，我提了一个悲观的猜想：智能也许造不出比自己更高的智能。理由是，如果造得出，就会一层比一层强，总有一层会强到能跳出自己的世界，告诉上一层和下一层："你也是被创造出来的。"可我们从来没有收到过这样的信号。

这一篇想把这个猜想拆成几个具体的问题，看看前人已经做到了哪里。另外，上一篇默认了一件事：每一层都是被上一层关在一个世界里造出来的。今天我们造 AI 的方式并不是这样，这让我意识到链可能不只有一种结构。

## 问题

两个问题：**我们是不是被创造出来的？我们造出来的智能，能不能超过我们？**

第一个问题，换个说法就是：我们是不是活在一个模拟里。

它们问的是同一条"智能造智能"的链。在这条链上，造我们的那一层（如果有的话）叫上一层，我们造出来的 AI 叫下一层。第一个问题问的是上一层，第二个问题问的是下一层。关于上一层，有模拟论证：如果文明能造、也愿意造大量模拟，大多数观察者就住在模拟里 [Bostrom 2003]；后来有人把模拟套模拟的整条链写了出来 [Steinhart 2010]，还算出了每一层的概率 [Bibeau-Delisle & Brassard 2021]。关于下一层，有智能爆炸的论证：比人聪明的机器能设计出更聪明的机器 [Good 1965]，Chalmers 把这个论证拆开逐条检查过 [Chalmers 2010]。

上一层我们什么也看不到，下一层我们正在亲手造。把下一层搞清楚，也许能说一点上一层的事。但先要问：这条链长什么样？

## 问题一：链是什么结构？

**上一篇默认的是递归嵌套。** 上一层给下一层造一个世界，下一层住在里面，不知道还有上一层。模拟论证默认的也是这个 [Bostrom 2003; Steinhart 2010]。上一篇的推理，包括"沉默说明可能超不过"，都建立在这个画面上。

**可今天真实发生的，却不是这种递归嵌套，而是共享迭代。** 不是人造了 AI、AI 再关起门来造下一个，而是人造了 AI，人和 AI 一起造下一个，再一起往下造，一层层叠上去。AI 从我们写的东西里学出来，自然知道是人造了它；我们也没把它关起来，而是和它一起写代码、做研究、造下一代。这就是递归自我改进（RSI）今天的样子，比早年的设想更松散：哥德尔机设想的是一个系统证明了"改了更好"就改写自己 [Schmidhuber 2003]，Yudkowsky 讨论的是改进自己能拿回多少回报 [Yudkowsky 2013]；今天是人和一批 AI 混在一起，改进下一批。

两种结构在代码里是两种不同的写法。

**递归嵌套：**

```python
def simulate(creator):
    created = creator.build()    # 上一层造出下一层
    simulate(created)            # 下一层在自己的世界里接着造
                                 # 它拿不到 creator：往上是断的
```

**共享迭代：**

```python
world = [humans]
while True:
    new = build(world)           # 新的一代由世界里所有的一起造
    world.append(new)            # 造出来就留在同一个世界里，谁都看得见谁
```

递归里，下一层拿不到上一层的引用，两层之间是断的；共享的世界里，谁都看得见谁，上一层和下一层之间是开着的。今天的人和 AI，是第二种。

（数学上，前者是一阶递推：新的只由上一个决定；后者是全历史递推：新的由前面所有的一起决定。）

于是有了一个不对称：**我们和下一层之间，链是开着的；我们和上一层之间，链是断的。** 我们造的 AI 清楚地知道我们，而我们对上一层（如果有的话）一无所知。看我们和 AI，是共享迭代；看我们和上一层，我们的处境却像递归嵌套里的下一层。我没找到有人专门讨论过这个不对称。

如果今天的世界就是共享迭代，那我们其实只是在按部就班地做眼下该做的事：人和 AI 一起，把整个文明能做到的边界往外推。在这种结构里，问"AI 会不会超过人"没有太大意义，因为 AI 不是隔开的下一层，而是和我们一起的一部分。（我也不想在这里加入"AI 会不会取代人类"的争论。我自己不这么认为，我觉得人和 AI 会一直协同工作。）可这样一来，共享迭代对回答"我们是不是被创造出来的"，几乎没有帮助。

这两种结构也许不是二选一。共享迭代可能会碰到一个极限：AI 在继承人类全部知识的同时，也继承了人类认识里的缺陷和盲点。如果有些东西建立在一个错误的前提上，在共享迭代里就很难跳出来。到了靠自己走不出去的时候，我们也许就会转向递归嵌套：专门造一个模拟环境，不让这个环境里的智能拿到任何关于人的东西，看它能不能自己发展出另一套知识体系。这对人可能是有用的。

所以我的看法是：今天的世界是共享迭代，不能用递归嵌套来给它建模；但也不能排除，递归嵌套会在某个时候接着发生。

要问的是：
- 哪一种结构，才是描述"智能造智能"最正确的结构？
- 共享迭代会不会碰到一个它自己走不出去的极限？
- 在什么条件下，我们会从共享迭代转向递归嵌套，去造一个真正不知道我们存在的下一层？
- 如果连我们自己都会走到这一步，那么我们的上一层，是不是也曾经这样做过？

这些问题都值得好好讨论。但这篇文章只是把共享迭代的可能性指出来，接下来的推导，大多还是以递归嵌套为主。如果是共享迭代，推导会是另外一套。

## 问题二：乐观和悲观，两条路

在递归嵌套里，如果我们是上一层造出来的、又和它隔开，那"被创造出来的能不能超过创造它的"有两种答案，引出的研究完全不一样。

### 乐观：被创造出来的能超过创造它的

如果乐观是对的，链上就会不断出现比上一层更强的下一层，那我们自己大概率也在这样一条链里。接下来自然要问两件事：能不能证明这一点？能不能和上一层联系上？

先说证明。难处在于，身在自己的世界里，很难看出自己是被创造出来的。想象一个住在二维程序里的小人，它就算把自己世界的规律全找了出来，也没法证明自己是在一个程序里，因为它看到的一切都是程序的一部分。要证明，得跳到程序外面去看。

对这一点，前人有两种相反的看法。有物理学家认为可以在我们的世界里找到破绽：如果我们的世界是在一个格子上算出来的，那么能量最高的宇宙射线，方向上可能会带着格子的痕迹 [Beane et al. 2014]。另一种看法是，任何身在一个世界里的推理装置，原则上都推不全它自己所在的世界 [Wolpert 2008]。我更倾向后一种。就算真测到了格子，也只能说明世界是离散的，说明不了有上一层在运行它。

再说联系。给下一层发信号很容易：我们想让 AI 知道什么，写进它的训练数据就行。可如果我们在一条链里，想给上一层发一个信号，该怎么发？这方面的研究很少。Yampolskiy 专门讨论过怎样从模拟里往外联系、甚至逃出去 [Yampolskiy 2023]。Chalmers 在一个脚注里提过一个更有意思的想法：上一层也许会在下一层开始造出和自己同级的智能时现身 [Chalmers 2010]。如果真是这样，那我们造出一个真正不知道我们存在的下一层，这件事本身就可能是发给上一层的信号。这又回到了问题一：要先知道这样的下一层在什么条件下才会出现。

当然，还有一种可能：上一层一直看得到我们，只是选择不回应。这和"为什么外星文明一直沉默"是同一类问题。有人认为他们是有意不和我们接触，就像动物园里的人不去打扰动物 [Ball 1973]；也有人认为他们是为了省能量，暂时休眠，等宇宙变冷了再活动 [Sandberg et al. 2016]。可从我们这里看，这几种情况是分不出来的。

### 悲观：被创造出来的永远超不过创造它的

我偏向悲观，理由是上一篇说的沉默：如果被创造出来的能超过创造它的，总会有某一层强到能突破出去，给上一层传出信号，可我们从没收到过。而且它有充分的理由这么做：就算它已经猜到自己在模拟里，也只有告诉上一层、得到回应，才能验证自己猜对了。

如果悲观是对的，要做的就是直接证明它：下一层永远超不过上一层。前人从三个方向给过理由。

第一个是算力。上一层要模拟一个世界，得在自己的世界里拿出算力来；下一层能用的算力，不会比上一层多。Bibeau-Delisle 和 Brassard 就是用这个思路，把一层比一层少写成了公式 [Bibeau-Delisle & Brassard 2021]。

第二个是逻辑。研究"一个智能能不能信任比自己更强的后代"的人发现，如果一个智能只做自己能证明是安全的事，那它就没法证明一个和自己一样强的后代是可信的，所以它不会去造这样的后代 [Yudkowsky & Herreshoff 2013]。这是从逻辑上给"一代造一代"设了一道坎。

第三个是复杂度。von Neumann 研究能自己复制自己的机器时发现，复杂度有一个门槛：低于这个门槛，造出来的东西一代不如一代；高于这个门槛，才有可能一代比一代复杂 [von Neumann 1966]。所以"超不过"也许不是绝对的，要看在门槛的哪一边。

这三条里，前两条有一个共同的问题：**它们把算力，或者说处理信息的能力，当成了智能。** 可算力多不等于更聪明。一张存好了所有题目答案的巨大表格，每道题都能答对，但没有人会说它聪明。如果智能不是算力，那"上一层算力多，所以下一层超不过"这个论证就站不住，得换一个衡量智能的量，重新证明一遍。这就是问题三要回答的。

也要说明，已经有实验结果往反方向指。有人用弱模型给出的答案去训练强模型，发现强模型最后能比教它的弱模型做得更好 [Burns et al. 2023]。看起来像是"被教的超过了教的"。但这里的强模型，事先已经在大量人类写的数据上训练过，它的本事不全是从弱老师那里来的。这恰好就是问题一说的：我们和下一层之间，链是开着的。

最后一个问题，是我觉得最远、也最大的：**如果真有极限，这个极限的公式是什么？**

如果真能把这个极限写成一个数学公式，我猜，它会在某些物理定律上有投影：两边会有类似的形式，或者共有某些性质。

## 问题三：智能是什么，怎么量？

前面说"超过""超不过""有极限"，都默认了我们能量出智能。可这一点至今没有定义好。

这个问题是整件事的基石，对悲观这条路尤其如此。要证明下一层超不过上一层，要推出极限的公式，要拿它去和物理公式对照，都得先能把智能算出来。先能量，才能证。

前面那些问题，只能从这里问起。如果能找到一个靠得住的量法，它就是真正的基础；如果找不到，我们至少会知道卡在哪里。

### 先说智能不是什么

**它不是处理信息的速度。** 如果一道题背后已经有现成的算法，那只要把电路针对这个算法修得足够专门，就能越算越快。可这里面没有智能，只是在执行一个别人已经找到的方法。

**它也不是会做多少题。** 只有新问题才考得出智能。可新问题有个麻烦：它只能用一次。一道题解过一次，就不再是新题了。所以很难拿不同的测试来比较不同的智能。

### 前人走到了哪里

最有影响的定义有两个。

Chollet 认为，智能是学会新技能的效率：用尽量少的先天知识和经验，学会尽量多的新技能 [Chollet 2019]。这已经很接近"解决新问题"的意思了。他在文章里也提到，能量效率应该算进去，但只提了一句，没有给出具体的定义。

Legg 和 Hutter 给了一个很漂亮的数学定义：把一个智能放进所有可能的环境里，看它平均能拿到多少回报，越简单的环境权重越大 [Legg & Hutter 2007]。但他们明确说，不考虑花了多少时间、多少能量。这样一来，那张存了所有答案的巨大表格，和一个真正聪明的算法，会得到一样的分数。

Hernández-Orallo 则从"怎么出题、怎么考"的角度，系统地研究过怎样衡量动物、人和机器的能力，包括题目的难度该怎么定 [Hernández-Orallo 2017]。

最近一两年，开始有人把能量直接放进来。Takahashi 和 Hayashi 算的是：每消耗一焦耳能量，能学到多少比特的新结构 [Takahashi & Hayashi 2026]。Finzi 等人提出了一个量，衡量一个算力有限的观察者，能从一堆数据里学出多少结构 [Finzi et al. 2026]。更早一些，Still 等人证明，一个系统如果记住了对预测未来没用的信息，这些信息一定会以热的形式浪费掉 [Still et al. 2012]。

物理学里还有一个更老的线索。Bennett 指出，有规律、能压缩的数据，本身就像燃料：只要知道它最短的描述方式，就能从中取出能量；不知道，就取不出来 [Bennett 1982]。

天文学那边也有人用能量来比较复杂程度。Chaisson 计算了星系、恒星、行星、生命和人类社会每单位质量、每单位时间流过多少能量，发现越复杂的系统，这个数越大 [Chaisson 2011]。不过他认为这个数可以一直增长、没有上限，这和悲观的猜想正好相反。

### 还缺什么

把这些放在一起看，我觉得有三个地方还没解决。

**第一，"新"的意思还不对。** 现在按能量来算的工作里，"新"指的是对学习者自己是新的。一个模型学会了一件全世界早就知道的事，也算学到了新结构。可我关心的是对整个世界都是新的规律，也就是在这之前根本没人知道的规律。学会别人发现的东西，和自己发现一个新东西，应该是两回事。

**第二，没人算过"发现"本身要花多少能量。** Bennett 说，知道了最短的描述，就能从数据里取出能量。可要找到这个最短描述，本身要花多少能量？我没找到有人算过。发现一条新规律，就是把一段数据从"取不出能量"变成"取得出能量"。这个转变要付出的代价，也许就是智能的一个物理定义。

**第三，刻度该不该定死，还说不准。** Chalmers 提醒过：换一种刻度来衡量智能，像"会不会收敛到一个极限"这样的结论可能就变了 [Chalmers 2010]。这背后有一个我还没想清楚的选择：量智能的时候，要不要把花掉的资源算进去？

一种是不算，只看它能做到什么。这更接近我们平时说的"更聪明"，但刻度会跟着我们选的任务走。另一种是算进去，看做到这些花了多少能量。能量是物理量，刻度就定住了，问题二里那个极限，也更有可能在物理定律里找到投影。

这两条路我觉得都走得通，哪一条更对，本身也是要回答的问题。

如果走第二条，我目前的候选是：**智能，就是发现一条对世界来说是新的规律，所要花的能量。** 运行已经知道的规律，不算。这只是一个候选，可能是错的，也正是要去检验的。

## 问题四：在下一层能做的实验

上一层我们看不到，但下一层我们正在亲手造，可以在那里做实验。

第一个实验，是亲手造一层递归嵌套。把训练数据里所有关于人类和 AI 的内容都去掉，也不告诉模型它是 AI，让它只在一个模拟出来的环境里学。然后看两件事：它能不能自己发展出另一套知识体系，而不是继承我们的盲点；它能不能只凭自己能接触到的东西，推出自己是被创造出来的。这其实是让我们的下一层，去经历我们面对上一层时的处境。现在已经知道，模型常常能认出"我正在被测试" [Needham et al. 2025]，但那是在它知道人类、知道 AI 的前提下。把这些都拿掉以后，它还能不能认出来，就是另一回事了。

第二个实验，是在这样隔开的环境里一代代往下造：每一代只由上一代教出来，用现场生成、只用一次的新题来考，同时记下花了多少能量，用问题三的尺子量每一代能达到上一代的多少，看这个比例怎么变、有没有门槛。已经有人用真实模型的数据，拟合过"一层模型监督下一层模型"能走多远 [Engels et al. 2025]，这个方法可以借来用。

这两个实验都有一个前提：在下一层量到的东西，要能拿来推断上一层，就得假设"一层造一层"的规律在每一层都一样。这个前提本身对不对，也是要问的。

## 现在站在哪里

问题一（结构）和问题三（尺子）是地基：问题一说明今天是共享迭代，但我们关心的问题要在递归嵌套里才问得出来；问题三要找一把量智能的尺子。问题二是在递归嵌套里的两条路。问题四是能动手的部分：亲手造一层递归嵌套，再用尺子去量。

这一篇只是把问题问了出来，下一步具体怎么做，我还没想好。能想到的入口有几个：可以先把递归嵌套和共享迭代写成数学模型，看共享迭代会不会碰到一个靠自己走不出去的极限；也可以先去找那把尺子，在一个能完全算清楚的小世界里试着量一量；还可以先拿开源的小模型，做一个问题四的小版本。先从哪一个开始，会在下一篇里写。

还是没有答案，但至少知道该先问什么了。

---

*本文由作者构思、口述，Claude 协作整理。*

## 参考文献

- [Ball 1973] Ball, J. A. (1973). The zoo hypothesis. *Icarus*, 19(3), 347–349. doi:10.1016/0019-1035(73)90111-5
- [Beane et al. 2014] Beane, S. R., Davoudi, Z., & Savage, M. J. (2014). Constraints on the universe as a numerical simulation. *European Physical Journal A*, 50(9), 148. doi:10.1140/epja/i2014-14148-0. arXiv:1210.1847
- [Bennett 1982] Bennett, C. H. (1982). The thermodynamics of computation—a review. *International Journal of Theoretical Physics*, 21(12), 905–940. doi:10.1007/BF02084158
- [Bibeau-Delisle & Brassard 2021] Bibeau-Delisle, A., & Brassard, G. (2021). Probability and consequences of living inside a computer simulation. *Proceedings of the Royal Society A*, 477(2247), 20200658. doi:10.1098/rspa.2020.0658. arXiv:2008.09275
- [Bostrom 2003] Bostrom, N. (2003). Are you living in a computer simulation? *The Philosophical Quarterly*, 53(211), 243–255. doi:10.1111/1467-9213.00309
- [Burns et al. 2023] Burns, C., et al. (2023). Weak-to-strong generalization: Eliciting strong capabilities with weak supervision. arXiv:2312.09390
- [Chaisson 2011] Chaisson, E. J. (2011). Energy rate density as a complexity metric and evolutionary driver. *Complexity*, 16(3), 27–40. doi:10.1002/cplx.20323
- [Chalmers 2010] Chalmers, D. J. (2010). The singularity: A philosophical analysis. *Journal of Consciousness Studies*, 17(9–10), 7–65.
- [Chollet 2019] Chollet, F. (2019). On the measure of intelligence. arXiv:1911.01547
- [Engels et al. 2025] Engels, J., Baek, D. D., Kantamneni, S., & Tegmark, M. (2025). Scaling laws for scalable oversight. *Advances in Neural Information Processing Systems 38* (NeurIPS 2025). arXiv:2504.18530
- [Finzi et al. 2026] Finzi, M., Qiu, S., Jiang, Y., Izmailov, P., Kolter, J. Z., & Wilson, A. G. (2026). From entropy to epiplexity: Rethinking information for computationally bounded intelligence. arXiv:2601.03220
- [Good 1965] Good, I. J. (1965). Speculations concerning the first ultraintelligent machine. *Advances in Computers*, 6, 31–88. doi:10.1016/S0065-2458(08)60418-0
- [Hernández-Orallo 2017] Hernández-Orallo, J. (2017). *The Measure of All Minds: Evaluating Natural and Artificial Intelligence*. Cambridge University Press. doi:10.1017/9781316594179
- [Legg & Hutter 2007] Legg, S., & Hutter, M. (2007). Universal intelligence: A definition of machine intelligence. *Minds and Machines*, 17(4), 391–444. doi:10.1007/s11023-007-9079-x. arXiv:0712.3329
- [Needham et al. 2025] Needham, J., Edkins, G., Pimpale, G., Bartsch, H., & Hobbhahn, M. (2025). Large language models often know when they are being evaluated. arXiv:2505.23836
- [Sandberg et al. 2016] Sandberg, A., Armstrong, S., & Ćirković, M. M. (2016). That is not dead which can eternal lie: The aestivation hypothesis for resolving Fermi's paradox. *Journal of the British Interplanetary Society*, 69(11), 406–415. arXiv:1705.03394
- [Schmidhuber 2003] Schmidhuber, J. (2003). Gödel machines: Self-referential universal problem solvers making provably optimal self-improvements. arXiv:cs/0309048
- [Steinhart 2010] Steinhart, E. (2010). Theological implications of the simulation argument. *Ars Disputandi*, 10(1), 23–37. doi:10.1080/15665399.2010.10820012
- [Still et al. 2012] Still, S., Sivak, D. A., Bell, A. J., & Crooks, G. E. (2012). Thermodynamics of prediction. *Physical Review Letters*, 109(12), 120604. doi:10.1103/PhysRevLett.109.120604
- [Takahashi & Hayashi 2026] Takahashi, K., & Hayashi, Y. (2026). Thermodynamic limits of physical intelligence. In *Artificial General Intelligence (AGI 2026)*, LNCS, Springer, 339–354. doi:10.1007/978-3-032-33195-3_24. arXiv:2602.05463
- [von Neumann 1966] von Neumann, J. (1966). *Theory of Self-Reproducing Automata* (A. W. Burks, Ed.). University of Illinois Press.
- [Wolpert 2008] Wolpert, D. H. (2008). Physical limits of inference. *Physica D*, 237(9), 1257–1281. doi:10.1016/j.physd.2008.03.040
- [Yampolskiy 2023] Yampolskiy, R. V. (2023). How to escape from the simulation. *Seeds of Science*. doi:10.53975/wg1s-9j16
- [Yudkowsky 2013] Yudkowsky, E. (2013). Intelligence explosion microeconomics. Technical report 2013-1, Machine Intelligence Research Institute.
- [Yudkowsky & Herreshoff 2013] Yudkowsky, E., & Herreshoff, M. (2013). Tiling agents for self-modifying AI, and the Löbian obstacle. Machine Intelligence Research Institute, draft.
