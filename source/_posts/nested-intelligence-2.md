---
title: "Nested Intelligence (II): Asking the Questions First"
date: 2026-11-23 10:00:00
slug: nested-intelligence-2-asking-the-questions
excerpt: "Breaking the pessimistic conjecture of the first post into four questions: the structure of the chain, the optimistic and pessimistic paths, how to measure intelligence, and experiments we can run on the layer below."
description: "Part two of Nested Intelligence: recursive nesting versus shared iteration, a review of prior work on the simulation argument, intelligence explosion and measuring intelligence, and the questions that come next."
lang: en
translation_key: nested-intelligence-2-asking-the-questions
---

At the end of [the first post](/posts/when-reality-feels-structured/), I proposed a pessimistic conjecture: intelligence may not be able to create an intelligence greater than itself. The reason: if it could, each layer would be stronger than the one before, and sooner or later some layer would be strong enough to break out of its own world and tell the layers above and below: "You were created too." Yet we have never received such a signal.

This post breaks that conjecture into concrete questions and looks at how far earlier work has gone. The first post also assumed something: that every layer is created by the layer above it and kept inside a world of its own. That is not how we build AI today, and it made me realise the chain may have more than one structure.

## The questions

Two questions: **Were we created? Can the intelligence we create surpass us?**

The first question, put another way, is whether we live in a simulation.

Both ask about the same chain of "intelligence creating intelligence". On this chain, the layer that created us (if there is one) is called the layer above; the AI we create is called the layer below. The first question is about the layer above, the second about the layer below. On the layer above, there is the simulation argument: if civilisations can and want to run many simulations, most observers live in one [Bostrom 2003]; later work wrote out the whole chain of simulations within simulations [Steinhart 2010] and computed the probability of each level [Bibeau-Delisle & Brassard 2021]. On the layer below, there is the intelligence explosion argument: a machine smarter than humans could design an even smarter machine [Good 1965], and Chalmers took this argument apart and examined it step by step [Chalmers 2010].

We can see nothing of the layer above, but we are building the layer below with our own hands. Understanding the layer below might tell us something about the layer above. But first: what does this chain look like?

## Question one: what is the structure of the chain?

**The first post assumed recursive nesting.** The layer above builds a world for the layer below; the layer below lives inside it and does not know there is a layer above. The simulation argument assumes the same picture [Bostrom 2003; Steinhart 2010]. Everything in the first post, including "the silence suggests it cannot be surpassed", rests on this picture.

**But what is actually happening today is not recursive nesting. It is shared iteration.** It is not that humans built AI and AI then shuts the door and builds the next one. Humans built AI, humans and AI together build the next one, and they keep building together, generation after generation. AI learns from what we wrote, so it naturally knows that humans made it; and we have not locked it away, we write code, do research and build the next generation together with it. This is what recursive self-improvement (RSI) looks like today, looser than the early visions: the Gödel machine imagined a system that rewrites itself once it has proved the rewrite is better [Schmidhuber 2003], and Yudkowsky asked how much return a system gets from improving itself [Yudkowsky 2013]; today it is humans and a batch of AIs, mixed together, improving the next batch.

In code, the two structures are written differently.

**Recursive nesting:**

```python
def simulate(creator):
    created = creator.build()    # the layer above builds the layer below
    simulate(created)            # the layer below keeps building in its own world
                                 # it has no reference to creator: upward is cut off
```

**Shared iteration:**

```python
world = [humans]
while True:
    new = build(world)           # each new generation is built by everyone in the world
    world.append(new)            # and stays in the same world, where everyone sees everyone
```

In recursion, the layer below has no reference to the layer above, so the two are cut off. In a shared world, everyone sees everyone, so the layer above and the layer below are open to each other. Humans and AI today are the second kind.

(Mathematically, the first is a first-order recurrence: each new term depends only on the one before. The second is a full-history recurrence: each new term depends on all the terms before it.)

This gives an asymmetry: **between us and the layer below, the chain is open; between us and the layer above, it is cut off.** The AI we build knows us well, while we know nothing about the layer above (if there is one). Looking at us and AI, we see shared iteration; looking at us and the layer above, our situation looks like the layer below in a recursive nesting. I have not found anyone who discusses this asymmetry directly.

If today's world is shared iteration, then we are simply doing what is in front of us, step by step: humans and AI together pushing out the boundary of what the whole civilisation can do. In this structure, asking "will AI surpass humans" does not mean much, because AI is not a separate layer below us but part of us. (I don't want to enter the debate about whether AI will replace humans here. I don't think it will; I believe humans and AI will keep working together.) But then shared iteration does almost nothing to answer "were we created".

The two structures may not be either-or. Shared iteration may hit a limit: when AI inherits all of human knowledge, it also inherits the flaws and blind spots in how humans understand the world. If some things rest on a wrong premise, it is hard to escape it within shared iteration. When we can no longer find a way out on our own, we may turn to recursive nesting: build a simulated environment on purpose, keep everything about humans out of it, and see whether the intelligence inside develops a different body of knowledge of its own. That could be useful to us.

So my view is: today's world is shared iteration and cannot be modelled as recursive nesting; but we cannot rule out that recursive nesting will happen at some point after it.

The questions to ask:
- Which structure is the most correct description of "intelligence creating intelligence"?
- Will shared iteration hit a limit it cannot get out of by itself?
- Under what conditions would we move from shared iteration to recursive nesting, and build a layer below that truly does not know we exist?
- If even we would come to this, did our layer above once do the same?

These questions all deserve proper discussion. This post only points out the possibility of shared iteration; most of what follows still reasons within recursive nesting. Under shared iteration, the reasoning would be different.

## Question two: two paths, optimistic and pessimistic

In recursive nesting, if we were made by the layer above and are cut off from it, then "can the created surpass its creator" has two answers, and they lead to completely different research.

### Optimistic: the created can surpass its creator

If the optimistic view is right, the chain keeps producing layers stronger than the layer above them, and we are very likely in such a chain ourselves. Two questions follow naturally: can we prove it? Can we reach the layer above?

First, proof. The difficulty is that from inside your own world, it is hard to tell that you were created. Imagine a small figure living in a two-dimensional program. Even if it found every law of its world, it could not prove it was inside a program, because everything it sees is part of the program. To prove it, it would have to step outside the program and look.

Earlier work holds two opposite views on this. Some physicists think we could find a flaw from within our world: if our world is computed on a lattice, the highest-energy cosmic rays might carry traces of that lattice in their directions [Beane et al. 2014]. The other view is that no inference device inside a world can, in principle, fully infer the world it is in [Wolpert 2008]. I lean towards the second. Even if a lattice were found, it would only show that the world is discrete, not that a layer above is running it.

Next, contact. Sending a signal to the layer below is easy: whatever we want AI to know, we put in its training data. But if we are in a chain, how would we send a signal to the layer above? There is little research on this. Yampolskiy has discussed how one might contact the outside of a simulation, or even escape it [Yampolskiy 2023]. Chalmers, in a footnote, raises a more interesting idea: the layer above might reveal itself when the layer below starts creating intelligence at its own level [Chalmers 2010]. If so, our creating a layer below that truly does not know we exist could itself be a signal to the layer above. This leads back to question one: we first need to know under what conditions such a layer below would appear.

There is, of course, another possibility: the layer above sees us all along and simply chooses not to respond. This is the same kind of question as "why are alien civilisations silent". Some argue they deliberately avoid contact, like zookeepers who leave the animals alone [Ball 1973]; others argue they are dormant to save energy, waiting for the universe to cool [Sandberg et al. 2016]. From where we stand, these cases cannot be told apart.

### Pessimistic: the created can never surpass its creator

I lean towards the pessimistic view, for the reason the first post gave, the silence: if the created could surpass its creator, some layer would be strong enough to break out and send a signal to the layer above, and we have never received one. And it would have every reason to do so: even if it already suspected it was in a simulation, the only way to confirm the guess is to tell the layer above and get a response.

If the pessimistic view is right, the task is to prove it directly: the layer below can never surpass the layer above. Earlier work has given reasons from three directions.

The first is compute. To simulate a world, the layer above must spend compute from its own world; the layer below cannot have more compute than the layer above. Bibeau-Delisle and Brassard used this idea to write the layer-by-layer decrease as a formula [Bibeau-Delisle & Brassard 2021].

The second is logic. People studying "can an intelligence trust a successor stronger than itself" found that if an intelligence only does what it can prove safe, it cannot prove that a successor as strong as itself is trustworthy, so it will not build one [Yudkowsky & Herreshoff 2013]. This puts a logical hurdle in front of "one generation building the next".

The third is complexity. Studying machines that can reproduce themselves, von Neumann found a complexity threshold: below it, each generation is worse than the last; above it, each generation can become more complex than the last [von Neumann 1966]. So "cannot surpass" may not be absolute; it depends on which side of the threshold you are on.

Of these three, the first two share a problem: **they treat compute, or the capacity to process information, as intelligence.** But more compute does not mean smarter. A giant table storing the answer to every question gets every question right, yet no one would call it intelligent. If intelligence is not compute, then the argument "the layer above has more compute, so the layer below cannot surpass it" does not hold; it has to be proved again with a different measure of intelligence. That is what question three is about.

I should also say that there are already experimental results pointing the other way. When a strong model is trained on answers from a weak model, the strong model ends up doing better than the weak model that taught it [Burns et al. 2023]. It looks like "the student surpassed the teacher". But the strong model had already been trained on a large amount of human-written data, so not all of its ability came from the weak teacher. This is exactly what question one says: between us and the layer below, the chain is open.

The last question is, to me, the furthest away and the biggest: **if there is a limit, what is its formula?**

If this limit can really be written as a mathematical formula, my guess is that it has projections in some physical laws: the two would share a similar form, or some common properties.

## Question three: what is intelligence, and how do we measure it?

"Surpass", "cannot surpass" and "a limit" all assume we can measure intelligence. That is still not well defined.

This question is the cornerstone of the whole thing, especially for the pessimistic path. To prove the layer below cannot surpass the layer above, to derive the formula of the limit, to compare it with physical laws, we first need to be able to compute intelligence. Measure first, then prove.

The earlier questions can only be asked from here. If we find a reliable way to measure it, that is the real foundation; if we cannot, at least we will know where we are stuck.

### What intelligence is not

**It is not the speed of processing information.** If a problem already has a known algorithm behind it, a circuit tuned specifically for that algorithm can run faster and faster. But there is no intelligence in that, only the execution of a method someone else already found.

**Nor is it how many problems you can solve.** Only new problems test intelligence. But new problems have a catch: each can be used only once. Once solved, it is no longer new. So it is hard to compare different intelligences using different tests.

### How far earlier work has gone

Two definitions have been the most influential.

Chollet defines intelligence as skill-acquisition efficiency: learning as many new skills as possible from as little prior knowledge and experience as possible [Chollet 2019]. This is already close to "solving new problems". He also mentions that energy efficiency should count, but only in passing, without a concrete definition.

Legg and Hutter give an elegant mathematical definition: place an agent in every possible environment and see how much reward it gets on average, with simpler environments weighted more [Legg & Hutter 2007]. But they explicitly ignore how much time or energy is spent. As a result, the giant table of answers and a truly intelligent algorithm get the same score.

Hernández-Orallo studied, from the angle of "how to set and grade the test", how to measure the abilities of animals, humans and machines, including how to define the difficulty of a task [Hernández-Orallo 2017].

In the last year or two, people have started putting energy in directly. Takahashi and Hayashi compute how many bits of new structure can be learned per joule [Takahashi & Hayashi 2026]. Finzi and colleagues propose a quantity for how much structure an observer with limited compute can learn from data [Finzi et al. 2026]. Earlier, Still and colleagues showed that if a system remembers information that is useless for predicting the future, that information is necessarily wasted as heat [Still et al. 2012].

Physics has an older clue. Bennett pointed out that patterned, compressible data is itself like fuel: if you know its shortest description, you can extract energy from it; if you don't, you can't [Bennett 1982].

In astronomy, too, energy has been used to compare complexity. Chaisson computed how much energy flows per unit mass per unit time through galaxies, stars, planets, life and human society, and found that the more complex the system, the larger this number [Chaisson 2011]. He believes, though, that this number can keep growing without limit, the opposite of the pessimistic conjecture.

### What is missing

Putting these together, I think three things remain unsolved.

**First, the meaning of "new" is not right yet.** In current energy-based work, "new" means new to the learner. A model that learns something the whole world already knows still counts as learning new structure. What I care about is a regularity that is new to the whole world, one that nobody knew before. Learning what someone else discovered and discovering something yourself should be two different things.

**Second, no one has computed the energy cost of discovery itself.** Bennett says that once you know the shortest description, you can extract energy from the data. But how much energy does it cost to find that shortest description? I have not found anyone who has computed it. Discovering a new regularity turns a piece of data from "no energy can be extracted" into "energy can be extracted". The price of that transition may be a physical definition of intelligence.

**Third, it is not yet clear whether the scale should be fixed.** Chalmers warned that measuring intelligence on a different scale can change conclusions such as "does it converge to a limit" [Chalmers 2010]. Behind this is a choice I have not settled: when measuring intelligence, should the resources spent be counted?

One option is not to count them, and look only at what it can do. This is closer to what we usually mean by "smarter", but the scale then depends on which tasks we choose. The other is to count them, and look at how much energy it took. Energy is a physical quantity, so the scale is fixed, and the limit from question two is more likely to find its projection in physical laws.

I think both paths are workable; which one is more right is itself a question to answer.

If we take the second, my current candidate is: **intelligence is the energy it takes to discover a regularity that is new to the world.** Running regularities that are already known does not count. This is only a candidate. It may be wrong, and testing it is exactly the point.

## Question four: experiments on the layer below

We cannot see the layer above, but we are building the layer below with our own hands, and we can run experiments there.

The first experiment is to build one layer of recursive nesting ourselves. Remove everything about humans and AI from the training data, don't tell the model it is an AI, and let it learn only inside a simulated environment. Then look at two things: whether it develops a different body of knowledge of its own, instead of inheriting our blind spots; and whether, using only what it can access, it can infer that it was created. This puts our layer below in the situation we are in with respect to the layer above. We already know that models can often tell "I am being tested" [Needham et al. 2025], but that is when they know about humans and about AI. Whether they can still tell once all of that is removed is a different matter.

The second experiment is to build generation after generation inside such an isolated environment: each generation is taught only by the one before, tested on fresh problems generated on the spot and used only once, with the energy spent recorded, and measured with the ruler from question three to see what fraction of the previous generation each one reaches, how that ratio changes, and whether there is a threshold. Others have already fitted, from real model data, how far "one layer of models overseeing the next" can go [Engels et al. 2025]; that method can be borrowed.

Both experiments rest on an assumption: for what we measure on the layer below to tell us anything about the layer above, we must assume that the rule of "one layer creating the next" is the same at every layer. Whether that assumption holds is itself a question.

## Where we stand

Question one (structure) and question three (the ruler) are the foundation: question one shows that today is shared iteration, but the questions we care about can only be asked within recursive nesting; question three is about finding a ruler for intelligence. Question two is the two paths within recursive nesting. Question four is the hands-on part: build one layer of recursive nesting ourselves, then measure with the ruler.

This post only asks the questions; I haven't worked out what exactly to do next. There are a few possible entry points: first write recursive nesting and shared iteration as mathematical models and see whether shared iteration hits a limit it cannot get out of on its own; or first look for the ruler, trying to measure in a small world that can be fully computed; or first run a small version of question four with small open-source models. Which one comes first will be in the next post.

Still no answer, but at least we know what to ask first.

---

*Conceived and dictated by the author, organised in collaboration with Claude.*

## References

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
