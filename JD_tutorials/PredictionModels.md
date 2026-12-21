# Module: How Machines Decide — Trees, Forests and Clusters (2-Hour Draft)

Nov 9, 2026 · @Joseph Duraisingh

## Module overview

In 2 hours, students meet three new machine learning models: decision trees, random forests, and clustering. They learn each one by what goes in, how it is built inside, and what comes out, with no math. This module follows the regression module and uses the same Kaggle dataset.

**The lens for every model (put this on the wall):**

1. **Input:** what goes in? Which columns, one student at a time or all students at once?
2. **Architecture:** what shape is the machine inside? A line, a flowchart, a crowd of flowcharts, or groups?
3. **Output:** what comes out? A number, a yes/no label, or a group?
4. **Teacher:** does it need an answer column to learn from, or does it find patterns on its own?

**By the end, students can:**

1. Describe a decision tree as a flowchart of yes/no questions and trace one student through it.
2. Explain why a forest of trees that vote usually beats a single tree.
3. Explain that clustering finds groups without any answer column, and that people decide what the groups mean.
4. Pick the right model for a question, using the input, architecture, and output lens.

**Dataset:** [Students' Social Media Addiction](https://www.kaggle.com/datasets/adilshamim8/social-media-addiction-vs-relationships/data) on Kaggle (705 students aged 16 to 25). Trees and forests predict the yes/no column Affects\_Academic\_Performance. Clustering ignores that column.

**Tools:** Orange Data Mining, a free drag-and-drop app that draws trees and clusters as pictures. Paper cards and the whiteboard come first in every part; the software only confirms what students already did by hand.

**Vocabulary:** root, branch, leaf, depth, training set, test set, vote, cluster, center, labeled vs. unlabeled data.

## Timeline at a glance

Each model gets a hands-on paper activity, then a short software check, then one picture that sums up its architecture. Times total 120 minutes.

| Time | Part | Students do | Mini task output |
| --- | --- | --- | --- |
| 0:00–0:10 | Warm-up: the big picture | Sketch last module's regression as a machine card | A filled input / architecture / output card |
| 0:10–0:40 | 1. Decision trees | Sort student cards with yes/no questions, then build a tree in Orange | A paper tree and one traced prediction |
| 0:40–0:50 | Break |  |  |
| 0:50–1:15 | 2. Random forests | Paper trees vote as a "human forest", then compare tree vs. forest in Orange | Vote tally and accuracy comparison |
| 1:15–1:40 | 3. Clustering | Human k-means on the whiteboard, then k-Means in Orange | Named groups with a one-line description each |
| 1:40–2:00 | 4. Compare and challenge | Match scenarios to the right model | Scenario answers and exit ticket |

## Warm-up: the big picture (10 min)

All three models take student data in and give an answer out. What changes is the machine in the middle, and whether it learns from an answer column. The picture below is the anchor for the whole session; project it now and return to it at the end of each part.

&#91;embedded content: the four models · input, architecture, output\]

Read each row left to right: what goes in, the shape of the machine, what comes out. Only clustering learns without an answer column.

**Mini task: machine card (5 min).** Hand out cards with three boxes: Input, Architecture, Output. Teams fill one in for last module's regression model:

- **Input:** one number column, such as daily usage hours.
- **Architecture:** a straight line.
- **Output:** a number, such as predicted sleep hours.

**Preview (5 min):** walk through the three new machines in the picture. Tell students: "By 2:00 you'll be able to fill in a card for each of these."

## Part 1: Decision trees (30 min)

A decision tree is a flowchart of yes/no questions that the computer writes for itself. It picks whichever question best splits students into a "Yes" pile and a "No" pile, then repeats on each pile.

**Lens:** Input = one student's row. Architecture = a flowchart of questions. Output = Yes or No for Affects\_Academic\_Performance. Teacher = needs the answer column to learn.

**Activity 1: be the tree (10 min).** Each team gets 16 student cards printed from the dataset. The front shows usage hours, sleep hours, Addicted\_Score, and Mental\_Health\_Score; the back shows the real answer (Yes or No).

1. Without flipping cards, teams pick one yes/no question, such as "Uses social media more than 5 hours a day?" They split the cards into two piles.
2. They ask one more question on each pile, up to 3 questions deep.
3. Each final pile gets a label: "Yes" or "No".
4. Flip the cards. Score = number of cards in the wrong pile. Lowest score wins.

**Activity 2: draw your tree (5 min).** Teams draw their questions as a flowchart on poster paper. Introduce the parts using their own drawing: the **root** is the first question, **branches** are the yes/no paths, and **leaves** are the final answers. **Depth** is how many questions deep it goes.

&#91;embedded content: example decision tree · depth 2, one student traced\]

Project this after teams draw their own trees, so the words root, branch, and leaf land on something they already built.

**Activity 3: the computer's tree (10 min).** In Orange, connect File → Tree → Tree Viewer. In the File widget, set Affects\_Academic\_Performance as the target. Set the tree's maximum depth to 3.

- Did the computer pick the same first question as your team?
- Now set the depth to 10. The tree becomes a tangle. Ask: "Is this tree smarter, or did it just memorize these students?" This is **overfitting**: like memorizing the practice test instead of learning the subject.

**Activity 4: trace a student (5 min).** Give each team 3 new student cards. They follow each card down the computer's depth-3 tree to a leaf. The leaf is the prediction.

## Part 2: Random forests (25 min)

One tree can be fooled by the particular students it happened to see. A random forest grows many trees, each from a random handful of students and a random few columns, then lets them vote.

**Lens:** Input = one student's row, sent to every tree. Architecture = many trees plus a vote counter. Output = the majority answer, plus how many trees agreed. Teacher = needs the answer column to learn.

&#91;embedded content: random forest · 4 trees vote on one student\]

The architecture is just Part 1's tree, copied many times with different training slices, plus a vote counter at the end.

**Activity 1: human forest (10 min).** The paper trees from Part 1 become a forest. Every team got different cards and asked different questions, just like a real forest.

1. Show 6 mystery student cards on the projector, one at a time.
2. Each team runs the card through its own paper tree and holds up Yes or No.
3. Tally the votes on the board. The majority is the forest's answer.
4. Reveal the real answers. Compare each team's score to the forest's score.

Ask: "Did the vote do better than most single trees? Why might that be?" Key line: "Different trees make different mistakes, and the vote cancels many of them out."

**Activity 2: tree vs. forest in Orange (10 min).** Add a Random Forest widget next to the Tree widget. Connect both, plus the data, to a Test and Score widget. Choose "Random sampling" with 70% for training.

- Explain the split as a practice test vs. a real test. The models study 70% of the students (the **training set**) and are graded on the other 30% they never saw (the **test set**).
- Read only the CA column: the share of test students each model got right. Which scored higher, the tree or the forest?

**Activity 3: too good to be true? (5 min).** Accuracy on this dataset may look surprisingly high. Ask: "Could one column be giving the answer away?" Remove Addicted\_Score in the File widget, rerun, and see what happens to CA. Remember, this is self-reported survey data, so a high score still doesn't mean the model understands why.

## Part 3: Clustering (25 min)

Clustering has no answer column at all. The computer sorts students who look alike into groups, and people decide what the groups mean.

**Lens:** Input = all students at once, using a few number columns and no answers. Architecture = groups gathered around centers (the method is called k-means). Output = a group number for every student. Teacher = none; this is **unlabeled** learning.

&#91;embedded content: k-means clustering · 3 steps and a repeat loop\]

Panel 2 is messy on purpose: the first grouping is rarely right, and repeating the loop is what sorts it out.

**Activity 1: human k-means (10 min).** Draw the usage hours (across) vs. sleep hours (up) graph on the whiteboard. Place 20 student cards as dots.

1. Choose 3 groups. Three volunteers stick a colored magnet anywhere on the board: these are the **centers**.
2. Every dot joins the nearest magnet. Circle each group in its color.
3. Move each magnet to the middle of its group.
4. Repeat steps 2 and 3 until no dot changes group (usually 2 or 3 rounds).

That loop is the whole architecture. The computer just does it faster and with more columns.

**Activity 2: k-Means in Orange (10 min).** Connect File → k-Means → Scatter Plot. In the File widget, set Affects\_Academic\_Performance to "skip" so the model never sees an answer. Pick 2 to 4 number columns, set k to 3, and color the scatter plot by cluster.

- Try k = 2 and k = 5. Do the groups still make sense?
- Optional: recolor by Affects\_Academic\_Performance. Do the clusters line up with the Yes/No answer, or not?

**Activity 3: name the cluster (5 min).** Teams write a 3-word name and a one-sentence description for each group, such as "Late-night scrollers: high usage, short sleep." Compare names across teams. Key line: "The computer found the groups, but we gave them meaning, and that is where our own assumptions sneak in."

**Handle with care:** names should describe habits, never people. No "addicts" groups, and never place classmates into clusters.

## Part 4: Compare and challenge (20 min)

Students finish by choosing the right machine for a question, using the same four-part lens. Hand out this cheat sheet, including last module's regression for contrast.

| Model | Input | Architecture | Output | Needs an answer column? | Can you see how it decided? |
| --- | --- | --- | --- | --- | --- |
| Regression | One student, number columns | A straight line | A number | Yes | Yes: read the line |
| Decision tree | One student, any columns | A flowchart of yes/no questions | A label (Yes/No) | Yes | Yes: trace the path |
| Random forest | One student, sent to every tree | Many trees plus a vote | A label, plus how many trees agreed | Yes | Partly: too many trees to read |
| Clustering | All students at once, no answers | Groups around centers | A group number for each student | No | Yes, but people decide what groups mean |

**Mini task: pick the machine (8 min).** Teams get 6 scenario cards and choose a model for each.

| Scenario | Best fit |
| --- | --- |
| Predict exactly how many hours a new student will sleep | Regression (a number) |
| Explain to the principal the exact reasons the model said "Yes" | Decision tree (readable path) |
| Get the most accurate Yes/No prediction possible | Random forest |
| Find types of social media users when nobody has labeled anyone | Clustering |
| Predict whether a new student will say social media affects their schoolwork | Decision tree or random forest |
| Group countries by how their students use social media | Clustering |

**Mini task: machine card from memory (7 min).** Each team picks one of today's three models and fills in a blank Input / Architecture / Output card without looking at notes.

**Share-out (5 min).** Two or three teams present their card. Point back to the big-picture diagram to close.

## Facilitator notes

**Prep checklist:**

- [ ] Install Orange Data Mining on every laptop (check with school IT early; it is a desktop app, not browser-based)
- [ ] Build and save one Orange workflow per part, so teams open a file instead of wiring widgets from scratch
- [ ] Print 16 student cards per team for Part 1, mixing Yes and No answers about evenly
- [ ] Print 6 mystery cards for Part 2 and 20 dot cards for Part 3
- [ ] Bring 3 colored magnets or sticky dots, poster paper, and markers
- [ ] Print machine cards, cheat sheets, and scenario cards for Part 4

**If Orange won't install:** use Google Colab. The whole module fits in a few lines, with students only changing column names.

```python
import pandas as pd
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier
from sklearn.cluster import KMeans
df = pd.read_csv("students_social_media.csv")   # rename to match your Kaggle download
X = df[["Avg_Daily_Usage_Hours", "Sleep_Hours_Per_Night", "Mental_Health_Score"]]
y = df["Affects_Academic_Performance"]
tree = DecisionTreeClassifier(max_depth=3).fit(X, y)          # one flowchart
forest = RandomForestClassifier(n_estimators=100).fit(X, y)   # 100 trees that vote
groups = KMeans(n_clusters=3, n_init=10).fit_predict(X)       # no y: clustering never sees the answer
```

**Exit ticket (3 questions):**

1. You have student data but no answer column. Which of today's models can you use?
2. Why does a forest of trees usually do better than one tree?
3. In a decision tree, what does the root question tell you?

**Common misconceptions to listen for:**

- "A deeper tree is always better." (It can memorize instead of learn.)
- "The clusters have built-in meaning." (People name them.)
- "High accuracy means the model knows why." (It only found a pattern in survey answers.)
- "The computer understands students." (It only sees the columns we give it.)

**Differentiation:** for teams that need support, pre-build the Orange workflows and give sentence frames for the lens. For fast finishers, compare the tree's first question to the columns that change the forest's accuracy most when removed.
