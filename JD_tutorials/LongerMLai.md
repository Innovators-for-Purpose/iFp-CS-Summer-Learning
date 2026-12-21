# Module: How Machines Decide — Trees, Forests and Clusters (6-Hour Draft)

Nov 9, 2026 · @Joseph Duraisingh

## Module overview

Over three 2-hour sessions (6 hours total), students learn decision trees, random forests, and clustering through the input, architecture, and output of each model, with no math. Most practice happens in short mock coding challenges with made-up data. One real-world dataset runs through every session to anchor the logic.

**The lens for every model (put this on the wall):**

1. **Input:** which columns go in? One case at a time, or all cases at once?
2. **Architecture:** what shape is the machine inside? A flowchart, a crowd of flowcharts that vote, or groups around centers?
3. **Output:** what comes out? A yes/no label, a confidence, or a group number?
4. **Teacher:** does it need an answer column to learn from?

**By the end, students can:**

1. Read and write the five-line model recipe in Python, and say which line is the input, the architecture, and the output.
2. Build a decision tree, print it as a flowchart, and explain what changing its depth does.
3. Train a random forest, test it on data it never saw, and spot a result that is too good to be true.
4. Cluster data with no answer column and explain that people decide what the groups mean.
5. Pick the right model for a question and defend the choice.

**The one real-world example:** [Students' Social Media Addiction](https://www.kaggle.com/datasets/adilshamim8/social-media-addiction-vs-relationships/data) on Kaggle (705 students aged 16 to 25). Each session opens with a picture of the model on this data, and the capstone in Session 3 runs real code on it. Everything else uses small made-up datasets: bus delays, spam emails, and a playlist.

**Tools:** Google Colab (free, browser-based Python) with scikit-learn, which Colab already includes. No installs needed. Students need no coding background; Challenge 0 covers everything they type.

**Vocabulary:** root, branch, leaf, depth, training set, test set, vote, confidence, cluster, center, labeled vs. unlabeled data, error message.

## Schedule at a glance

Each session follows the same rhythm: a real-world picture, a paper activity, a break, then coding challenges. About half of the 6 hours is hands-on coding.

| Session | Time | Block | Students do |
| --- | --- | --- | --- |
| 1. Trees | 0:00–0:15 | The big picture | Meet the lens and the five-line recipe |
| 1. Trees | 0:15–0:35 | Challenge 0 | Colab primer: run cells, read a table, pick columns |
| 1. Trees | 0:35–0:55 | Real-world tree + be the tree | Trace a real student, sort cards with yes/no questions |
| 1. Trees | 0:55–1:05 | Break |  |
| 1. Trees | 1:05–1:50 | Challenges 1.1–1.3 | Bus-delay tree, depth dial, bug hunt |
| 1. Trees | 1:50–2:00 | Wrap-up | Machine card and exit ticket |
| 2. Forests | 0:00–0:10 | Recap | Trace a new student through the tree picture |
| 2. Forests | 0:10–0:40 | Real-world forest + human forest | Paper trees vote; practice test vs. real test |
| 2. Forests | 0:40–0:50 | Break |  |
| 2. Forests | 0:50–1:50 | Challenges 2.1–2.4 | Spam filter: tree vs. forest, confidence, tree count, leak hunt |
| 2. Forests | 1:50–2:00 | Wrap-up | Machine card and exit ticket |
| 3. Clusters | 0:00–0:10 | Recap | Labeled or unlabeled? quick sort |
| 3. Clusters | 0:10–0:30 | Real-world clusters + human k-means | Move magnets until the groups settle |
| 3. Clusters | 0:30–1:00 | Challenges 3.1–3.3 | Playlist moods, pick k, place a new song |
| 3. Clusters | 1:00–1:10 | Break |  |
| 3. Clusters | 1:10–1:45 | Capstone | Run a forest or clusters on the real dataset |
| 3. Clusters | 1:45–2:00 | Share-out | Present findings, pick-the-machine game |

## The big picture and the lens in code (Session 1, 15 min)

All three models take data in and give an answer out; what changes is the machine in the middle. Project this picture at the start of every session.

&#91;embedded content: the four models · input, architecture, output\]

Read each row left to right: what goes in, the shape of the machine, what comes out. Only clustering learns without an answer column.

**The five-line recipe.** Every model in this module is built with the same five lines. Swapping the architecture means changing one line; everything else stays the same.

```python
X = data[["clue_1", "clue_2"]]     # INPUT: which columns go in
y = data["answer"]                 # TEACHER: the answer column (clustering skips this line)
model = DecisionTreeClassifier()   # ARCHITECTURE: which machine to build
model.fit(X, y)                    # LEARN from the examples
model.predict(new_rows)            # OUTPUT: answers for cases it has never seen
```

| Lens part | Decision tree | Random forest | Clustering |
| --- | --- | --- | --- |
| Input (`X`) | Clue columns | Clue columns | Clue columns |
| Teacher (`y`) | Answer column | Answer column | None |
| Architecture (`model =`) | `DecisionTreeClassifier()` | `RandomForestClassifier()` | `KMeans()` |
| Learn (`fit`) | `model.fit(X, y)` | `model.fit(X, y)` | `model.fit(X)` |
| Output | `model.predict(new)`: a label | `model.predict(new)`: a label; `predict_proba`: confidence | `model.labels_`: a group number |

**Mini task (5 min):** students copy the recipe onto an index card and label each line in their own words. They keep it for all three sessions.

## How the coding challenges work

Every challenge is a short mission with starter code and a few blanks (`___`). Students work in pairs: one types (driver), one reads and checks (navigator), and they swap at every new challenge.

**Each challenge card has:**

- **Mission:** what to find out, in one sentence.
- **Starter code:** paste into a Colab cell; fill in the blanks.
- **Check:** what the output should look like, so teams know when they're done.
- **Hint:** for teams that are stuck after 3 minutes.
- **Stretch:** an extra step for teams that finish early.

**Classroom rules:** error messages are clues, not failures. Read the last line first. Numbers in the checks come from a test run; small differences across Colab versions are fine, but the pattern should match.

### Challenge 0: Colab primer (Session 1, 20 min)

**Mission:** learn the four moves every later challenge uses: run a cell, make a table, count rows, and pick columns.

```python
import pandas as pd

snacks = pd.DataFrame({
    "snack":   ["chips", "apple", "cookie", "carrot"],
    "sweet":   [0, 1, 1, 0],   # 1 = yes, 0 = no
    "crunchy": [1, 1, 0, 1],
})

print(snacks)                        # 1. see the whole table
print(len(snacks))                   # 2. how many rows?
print(snacks["sweet"])               # 3. one column: single brackets
print(snacks[["sweet", "crunchy"]])  # 4. several columns: double brackets
```

**Check:** `len(snacks)` prints 4. Line 4 prints a two-column table.

**Tasks:** add a fifth snack to every list and rerun. Then change one 0 to a 1 and see the table update.

**Hint:** every list must have the same number of items, or Python raises an error.

**Why it matters:** the double brackets in line 4 are exactly how students will pick the input columns (`X`) in every challenge.

## Session 1: Decision trees

A decision tree is a flowchart of yes/no questions that the computer writes for itself. Students build one by hand, see one on real data, then code three of their own.

**Lens:** Input = one case's clue columns. Architecture = a flowchart. Output = a label. Teacher = needs an answer column.

### Be the tree (10 min, paper)

Each team gets 16 student cards printed from the real dataset: usage hours, sleep hours, and Addicted\_Score on the front, and Affects\_Academic\_Performance (Yes/No) on the back. Without flipping, teams split the cards with one yes/no question, then one more question per pile, up to 3 deep. They label each final pile Yes or No, flip the cards, and count mistakes. Lowest count wins.

### The real-world tree (10 min)

Show the picture below. Name the parts on the teams' own paper trees: the **root** is the first question, **branches** are the yes/no paths, **leaves** are the answers, and **depth** is how many questions deep it goes. Trace the highlighted student out loud.

&#91;embedded content: example decision tree · depth 2, one student traced\]

Project this after teams draw their own trees, so the words root, branch, and leaf land on something they already built.

### Challenge 1.1: Will the bus be late? (15 min)

**Mission:** train a tree on 12 school mornings, then predict 3 new ones.

```python
import pandas as pd
from sklearn.tree import DecisionTreeClassifier

bus = pd.DataFrame({
    "raining":       [1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0],   # 1 = yes
    "traffic_level": [1, 2, 3, 2, 1, 3, 1, 2, 3, 1, 3, 2],   # 1 light, 2 medium, 3 heavy
    "late":          ["no", "yes", "yes", "yes", "no", "yes", "no", "no", "yes", "no", "yes", "no"],
})

X = bus[[___, ___]]        # INPUT: the two clue columns
y = bus[___]               # TEACHER: the answer column
model = DecisionTreeClassifier(max_depth=2, random_state=0)   # ARCHITECTURE
model.fit(X, y)

new_days = pd.DataFrame({"raining": [1, 0, 0], "traffic_level": [2, 2, 3]})
print(model.predict(new_days))   # OUTPUT
```

**Check:** `['yes' 'no' 'no']`

**Hint:** column names go inside quotes, like `"raining"`. `random_state=0` just makes every team get the same tree.

**Discuss:** the third new day is dry with heavy traffic, and every dry, heavy-traffic morning in the data was late. So why did the tree say no? Challenge 1.2 finds out.

### Challenge 1.2: Read the flowchart and turn the depth dial (15 min)

**Mission:** print the tree as text, draw it on paper, then give it one more question.

```python
from sklearn.tree import export_text
print(export_text(model, feature_names=["raining", "traffic_level"]))
```

**Check (depth 2):** the root asks `traffic_level <= 1.50`, then the tree asks only about rain. There is no question left to catch dry, heavy-traffic days.

**Then:** change `max_depth=2` to `max_depth=3` in Challenge 1.1 and rerun both cells.

**Check (depth 3):** predictions become `['yes' 'no' 'yes']`, and the flowchart gains a third question, `traffic_level <= 2.50`, on the dry branch.

**Stretch:** print `model.score(X, y)` for depths 1, 2, and 3. You should see 0.83, 0.83, and 1.0. On the data it studied, deeper always looks better. Is a deeper tree always better on new data? Hold that question for Session 2.

### Challenge 1.3: Bug hunt (15 min)

**Mission:** each cell below is broken. Run it, read the last line of the error, explain the problem in plain English, and fix it.

```python
# Bug A
model2 = DecisionTreeClassifier()
print(model2.predict(new_days))

# Bug B
X = bus[["raining", "traffic"]]

# Bug C
print(model.predict([[1]]))
```

**Check:**

| Bug | Error's last line says | Plain English | Lens part | Fix |
| --- | --- | --- | --- | --- |
| A | `NotFittedError` | The machine never learned | Learn step skipped | Add `model2.fit(X, y)` first |
| B | `KeyError: "['traffic'] not in index"` | No column by that name | Input | Use `"traffic_level"` |
| C | `ValueError: X has 1 features, but ... is expecting 2` | Gave one clue to a machine built for two | Input doesn't fit the architecture | Pass both columns, as in `new_days` |

### Wrap-up (10 min)

Teams fill in a machine card (Input, Architecture, Output, Teacher) for the decision tree, then answer the Session 1 exit ticket.

## Session 2: Random forests

One tree can be fooled by the particular examples it happened to see. A random forest grows many trees, each from a random slice of the data, and lets them vote. This session also introduces testing a model on data it never studied.

**Lens:** Input = one case, sent to every tree. Architecture = many trees plus a vote counter. Output = the majority label, plus how many trees agreed. Teacher = needs an answer column.

### Recap (10 min)

Show the Session 1 tree picture. Hand out two new student cards and have teams trace each one to a leaf.

### The real-world forest and the human forest (30 min)

Show the picture below, then turn the class into a forest:

&#91;embedded content: random forest · 4 trees vote on one student\]

The architecture is just Session 1's tree, copied many times with different training slices, plus a vote counter at the end.

1. Each team keeps its paper tree from Session 1. Every team used different cards and questions, just like a real forest.
2. Show 6 mystery student cards, one at a time. Each team runs the card through its tree and holds up Yes or No.
3. Tally the votes; the majority is the forest's answer. Reveal the real answers and compare each team's score to the forest's.

**Practice test vs. real test (10 min of the 30):** ask, "Is it fair to grade a tree on the cards it was built from?" Teams set aside 4 of their 16 cards, rebuild their tree on the other 12, and test it on the 4 hidden ones. The 12 are the **training set**; the 4 are the **test set**.

### Setup cell: the mock email maker

Teams run this cell once before Challenge 2.1. It is a black box that makes 300 fake emails; students don't need to read inside it.

```python
import numpy as np
import pandas as pd

def make_mock_emails(n=300, seed=7):
    rng = np.random.default_rng(seed)
    spam = rng.random(n) < 0.4
    return pd.DataFrame({
        "links":            np.where(spam, rng.poisson(4, n), rng.poisson(1.5, n)),
        "caps_words":       np.where(spam, rng.poisson(3, n), rng.poisson(1.5, n)),
        "says_free":        np.where(spam, rng.random(n) < 0.5, rng.random(n) < 0.15).astype(int),
        "from_contact":     np.where(spam, rng.random(n) < 0.15, rng.random(n) < 0.6).astype(int),
        "already_reported": spam.astype(int),
        "spam":             np.where(spam, "yes", "no"),
    })

emails = make_mock_emails()
print(emails.head())
```

### Challenge 2.1: Tree vs. forest spam filter (15 min)

**Mission:** train both machines on 70% of the emails and grade them on the 30% they never saw.

```python
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split

X = emails[["links", "caps_words", "says_free", "from_contact"]]   # INPUT
y = emails["spam"]                                                  # TEACHER

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=42)

tree = DecisionTreeClassifier(random_state=0)
tree.fit(___, ___)                                   # study the practice set
forest = RandomForestClassifier(n_estimators=100, random_state=0)
forest.fit(___, ___)

print("tree:  ", tree.score(X_test, y_test))        # graded on unseen emails
print("forest:", forest.score(X_test, y_test))
```

**Check:** tree about 0.83, forest about 0.84 (the share of test emails each got right).

**Hint:** both blanks use the training set: `X_train, y_train`.

**Discuss:** the forest won, but only by a little. What would it mean if a team fit on `X_test` instead? (They'd be studying the answers to the real test.)

### Challenge 2.2: How sure is the forest? (15 min)

**Mission:** ask the forest about 3 new emails and see how much its trees agree.

```python
new_emails = pd.DataFrame({
    "links": [6, 0, 3], "caps_words": [5, 0, 2],
    "says_free": [1, 0, 0], "from_contact": [0, 1, 0],
})
print(forest.predict(new_emails))
print(forest.classes_)
print(forest.predict_proba(new_emails).round(2))
```

**Check:** predictions `['yes' 'no' 'yes']`; classes `['no' 'yes']`; confidence rows `[0. 1.]`, `[1. 0.]`, and `[0.44 0.56]`.

**Explain:** the second number in each row is roughly the share of trees voting yes. The first two emails are unanimous; the third is a near tie.

**Stretch:** design an email the forest is unsure about (close to 0.50 and 0.50). What makes it confusing?

### Challenge 2.3: How many trees? (15 min)

**Mission:** grow forests of different sizes and graph what happens.

```python
for n in [1, 5, 25, 100, 300]:
    f = RandomForestClassifier(n_estimators=n, random_state=0)
    f.fit(X_train, y_train)
    print(n, "trees:", round(f.score(X_test, y_test), 3))
```

**Check:** 1 tree 0.822, 5 trees 0.867, 25 trees 0.856, 100 trees 0.844, 300 trees 0.856.

**Discuss:** going from 1 tree to a few helps; after that, accuracy levels off and wobbles. More trees is not magic. Teams sketch the five points on paper as a quick line graph.

### Challenge 2.4: Too good to be true (15 min)

**Mission:** add one more column and investigate a suspiciously perfect score.

```python
cols = ["links", "caps_words", "says_free", "from_contact", "already_reported"]
X_leak = emails[cols]
Xa, Xb, ya, yb = train_test_split(X_leak, y, test_size=0.3, random_state=42)
f = RandomForestClassifier(random_state=0).fit(Xa, ya)
print(f.score(Xb, yb))
print(dict(zip(cols, f.feature_importances_.round(2))))
```

**Check:** the score is 1.0, and `already_reported` gets about 0.69 of the forest's attention; every other column gets 0.12 or less.

**Discuss:** "already\_reported" is just the answer in disguise; someone already marked it as spam. A real filter would never have it for a brand-new email. This is called a **leak**. Ask: "Could a column in our real student dataset be doing the same thing?" Save that question for the capstone.

### Wrap-up (10 min)

Machine card for the random forest, then the Session 2 exit ticket.

## Session 3: Clustering and capstone

Clustering has no answer column. The computer groups cases that look alike, and people decide what the groups mean. The session ends with a capstone on the real dataset.

**Lens:** Input = all cases at once, no answers. Architecture = groups gathered around centers (k-means). Output = a group number for every case. Teacher = none; this is **unlabeled** learning.

### Recap: labeled or unlabeled? (10 min)

Read out five tasks; students stand up if the machine needs an answer column. Examples: spot spam (yes), sort songs into moods nobody has named (no), predict a late bus (yes), find types of shoppers (no), guess a student's survey answer (yes).

### The real-world clusters and human k-means (20 min)

Show the picture below, then run the loop by hand on the whiteboard:

&#91;embedded content: k-means clustering · 3 steps and a repeat loop\]

Panel 2 is messy on purpose: the first grouping is rarely right, and repeating the loop is what sorts it out.

1. Draw usage hours (across) vs. sleep hours (up) and place 20 student cards as dots.
2. Three volunteers stick colored magnets anywhere: these are the **centers**.
3. Every dot joins its nearest magnet. Move each magnet to the middle of its group.
4. Repeat step 3 until no dot changes group, usually 2 or 3 rounds.

### Challenge 3.1: Playlist moods (10 min)

**Mission:** sort 12 songs into 3 groups using only energy and tempo, with no labels.

```python
import pandas as pd
from sklearn.cluster import KMeans

songs = pd.DataFrame({
    "song":   ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L"],
    "energy": [9, 8, 9, 2, 1, 3, 5, 6, 5, 8, 2, 6],   # 0 = sleepy, 10 = hype
    "tempo":  [9, 9, 8, 2, 3, 1, 5, 4, 6, 8, 2, 5],   # 0 = slow, 10 = fast
})

X = songs[["energy", "tempo"]]           # INPUT; notice there is no y
model = KMeans(n_clusters=___, n_init=10, random_state=0)   # ARCHITECTURE
model.fit(___)                           # LEARN, with no answers
songs["group"] = model.labels_           # OUTPUT: a group number per song
print(songs.sort_values("group"))
```

**Check (k = 3):** songs A, B, C, J share a group; D, E, F, K share a group; G, H, I, L share a group.

**Hint:** `fit` gets only `X` here, because there is no answer column.

**Discuss:** name each group in a few words, such as "chill", "steady", "hype". Group numbers are only name tags: group 2 is not better than group 0, and the numbers may come out in a different order on another computer.

### Challenge 3.2: See it and pick k (10 min)

**Mission:** draw the groups, then try a different number of groups.

```python
import matplotlib.pyplot as plt
plt.scatter(songs["energy"], songs["tempo"], c=songs["group"])
plt.xlabel("energy"); plt.ylabel("tempo"); plt.show()
```

**Then:** change `n_clusters` to 2, rerun Challenge 3.1 and this cell, then try 4.

**Check:** with 2, the medium songs (G, H, I, L) join the high-energy songs. With 4, song F gets a group of its own.

**Discuss:** which k tells the most useful story about this playlist? There is no single right answer; people choose k.

### Challenge 3.3: A new song arrives (10 min)

**Mission:** set `n_clusters` back to 3, rerun Challenge 3.1, then place two new songs.

```python
new_songs = pd.DataFrame({"energy": [7, 1], "tempo": [8, 2]})
print(model.predict(new_songs))
```

**Check:** `[2 1]`: the first song joins the A, B, C, J group and the second joins the D, E, F, K group (check by matching the numbers to Challenge 3.1's output).

**Explain:** for a new case, clustering's output is simply the nearest center.

### Capstone: back to the real dataset (35 min)

Teams return to the [Kaggle student dataset](https://www.kaggle.com/datasets/adilshamim8/social-media-addiction-vs-relationships/data) and pick one track. Upload the CSV to Colab first (Files panel → upload).

**Track A: forest.** Predict Affects\_Academic\_Performance, then hunt for a leak.

```python
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split

students = pd.read_csv("students_social_media.csv")   # rename to match your upload
cols = ["Avg_Daily_Usage_Hours", "Sleep_Hours_Per_Night", "Mental_Health_Score"]
X = students[cols]
y = students["Affects_Academic_Performance"]
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=42)
forest = RandomForestClassifier(random_state=0).fit(X_train, y_train)
print(forest.score(X_test, y_test))
print(dict(zip(cols, forest.feature_importances_.round(2))))
```

Then add `"Addicted_Score"` to `cols` and rerun. Does it behave like `already_reported` did in Challenge 2.4?

**Track B: clusters.** Find types of students without using any answer column.

```python
students = pd.read_csv("students_social_media.csv")
cols = ["Avg_Daily_Usage_Hours", "Sleep_Hours_Per_Night"]
model = KMeans(n_clusters=3, n_init=10, random_state=0).fit(students[cols])
students["group"] = model.labels_
print(students.groupby("group")[cols].mean().round(1))   # the typical student in each group
```

Then name each group by its habits and try a third column.

**Deliverable (one slide or poster):** Input (which columns), Architecture (which machine and why), Output (what came back), What we found (one sentence), and Could this mislead us? (one reason: a leak, self-reported data, or a group name that stereotypes).

**Handle with care:** describe habits, never people. No "addict" labels, and never place classmates into groups.

### Share-out and pick the machine (15 min)

Two or three teams present (8 min). Then play pick the machine (7 min): teams choose a model for each scenario.

| Scenario | Best fit |
| --- | --- |
| Explain to the principal the exact reasons the model said yes | Decision tree (readable path) |
| Get the most accurate yes/no prediction | Random forest |
| Find types of users when nobody has labeled anyone | Clustering |
| Know how sure the model is about one prediction | Random forest (vote share) |
| Place a brand-new song into an existing mood group | Clustering (nearest center) |
| Predict exactly how many hours a student sleeps | Regression, from the earlier module (a number, not a label) |

## Facilitator notes

**Prep checklist:**

- [ ] Confirm every student can sign in to Google Colab with a school or personal Google account
- [ ] Build one starter notebook per session with each challenge pre-pasted in its own cell; students use File → Save a copy in Drive
- [ ] Make a "blanks filled" version of each notebook for teams that need support
- [ ] Download the Kaggle CSV for the capstone and dry-run both tracks on it
- [ ] Print 16 student cards per team, 6 mystery cards, and 20 dot cards from the real dataset, mixing Yes and No answers about evenly
- [ ] Bring 3 colored magnets, poster paper, index cards, and markers

**Answer key:**

| Challenge | Blanks | Expected output |
| --- | --- | --- |
| 0 Primer | None | `len(snacks)` prints 4 |
| 1.1 Bus | `"raining", "traffic_level"`; `"late"` | `['yes' 'no' 'no']` |
| 1.2 Depth dial | None | Depth 3: `['yes' 'no' 'yes']`; scores 0.83, 0.83, 1.0 |
| 1.3 Bug hunt | Fixes in the bug table | Each cell runs without errors |
| 2.1 Tree vs. forest | `X_train, y_train` twice | Tree about 0.83, forest about 0.84 |
| 2.2 Confidence | None | `['yes' 'no' 'yes']`; third email `[0.44 0.56]` |
| 2.3 Tree count | None | 0.822, 0.867, 0.856, 0.844, 0.856 |
| 2.4 Leak | None | Score 1.0; `already_reported` about 0.69 |
| 3.1 Playlist | `3`; `X` | Groups: A B C J / D E F K / G H I L |
| 3.2 Pick k | None | k = 2 merges medium with high; k = 4 isolates F |
| 3.3 New song | None | `[2 1]` |

All checks come from a test run with scikit-learn 1.9 and pandas 3.0. Colab's versions may shift some decimals; the patterns should hold. The capstone code was not run against the real file, so the dry run matters.

**Exit tickets (2 minutes each):**

| Session | Questions |
| --- | --- |
| 1 | In the five-line recipe, which line is the architecture? What does a deeper tree add? |
| 2 | Why grade a model on a test set it never saw? What is a leak? |
| 3 | Which model works with no answer column? Who decides what a cluster means? |

**Common misconceptions to listen for:**

- "An error means I broke it." (Errors are the computer explaining what it needs.)
- "A deeper tree is always better." (It can memorize the practice set.)
- "100% accuracy means a great model." (Check for a leak first.)
- "Cluster 2 is better than cluster 0." (Group numbers are just name tags.)
- "The computer understands students." (It only sees the columns we give it.)

**Differentiation:** teams that need support start from the "blanks filled" notebook and focus on explaining output. Fast finishers do every stretch, then swap a model's architecture line in the capstone (tree instead of forest) and compare.
