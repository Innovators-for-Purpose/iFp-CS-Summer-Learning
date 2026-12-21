# Module: Finding Patterns with Regression (2-Hour Draft)

Nov 9, 2026 · @Joseph Duraisingh

## Module overview

In 2 hours, students learn to turn a question about the world into a two-variable hypothesis, let a tool "learn" a trend line from data, and use it to make and check predictions. No math is required: the model is treated as a black box, and the focus is on what goes in, what comes out, and whether to trust it.

**Big idea for students:** A machine learning model learns a rule from examples, then uses that rule to make guesses about new cases. Regression is the simplest version: it learns a line.

**Audience:** High school students, no statistics background. Works for 10 to 30 students in teams of 2 to 3.

**Dataset:** [Students' Social Media Addiction](https://www.kaggle.com/datasets/adilshamim8/social-media-addiction-vs-relationships/data) on Kaggle: 705 self-reported survey responses from students aged 16 to 25, with 13 columns. Every activity uses pairs of its number columns: daily social media hours, sleep hours, mental health score, addiction score, conflicts over social media, and age.

**Handle with care:** addiction and mental health can hit close to home for teens. Frame these columns as survey scores, not diagnoses, and never ask students to share their own scores.

**By the end, students can:**

1. Turn a question into a hypothesis with an input (X) and an output (Y).
2. Make a scatterplot and fit a trend line (the model) with a tool.
3. Read the model as a plain-English sentence and judge whether the pattern is strong, weak, or absent.
4. Use the model to predict a new case and measure how far off it was.
5. Explain why a pattern in data does not prove that one thing causes the other.

**Vocabulary (keep it to these):** input, output, data point, trend line (model), training data, prediction, error, strong vs. weak pattern, correlation vs. causation.

**Tools:** Google Sheets (free, browser-based, no install). Its trendline feature is the black-box model. An optional Python version for fast finishers is in the facilitator notes.

**Materials:** laptops or Chromebooks (one per team), projector, whiteboard, sticky notes, a long piece of string or uncooked spaghetti, printed hypothesis cards and project templates.

## Timeline at a glance

Six short parts, each ending in a mini task, with a break at the midpoint. Times total 120 minutes.

| Time | Part | Students do | Mini task output |
| --- | --- | --- | --- |
| 0:00–0:15 | 1. Human regression machine | Plot anonymous screen-time and sleep sticky notes, draw a line by hand | A class prediction for a "new student" |
| 0:15–0:30 | 2. Ask a question | Sort question cards, name input and output | One written hypothesis per team |
| 0:30–0:55 | 3. Train your first model | Scatterplot + trendline in Google Sheets | A model sentence and a strength rating |
| 0:55–1:05 | Break |  |  |
| 1:05–1:25 | 4. Prediction challenge | Predict hidden rows, then reveal the real answers | Team error score |
| 1:25–1:40 | 5. Fooled by data | Find hidden causes, break the model with an outlier | Detective card answers |
| 1:40–2:00 | 6. Mini project + gallery walk | Build a one-page finding, give feedback | Finished project poster |

## Part 1: Human regression machine (15 min)

Students do regression by hand with their own anonymous data, using two of the same variables they will meet in the Kaggle dataset. The software later feels familiar rather than magic.

**Setup:** Draw a large L-shaped graph on the whiteboard. Label the bottom "Social media yesterday (hours)" with ticks from 0 to 10, and the side "Sleep last night (hours)" with ticks from 4 to 11.

**Steps:**

1. Each student writes two numbers on a sticky note, with no name: hours on social media yesterday (their phone's screen-time settings help) and hours of sleep last night. (3 min)
2. Collect and shuffle the notes, then have volunteers place them on the graph. Shuffling keeps every dot anonymous. (4 min)
3. Ask: "What do you notice?" Accept any answer; one class may show a clear pattern, another almost none.
4. A volunteer holds the string or spaghetti across the dots to show the "best" line. Let others adjust it until the room agrees. (3 min)
5. **Mini task:** "A new student spent 7 hours on social media yesterday. How much did they sleep?" Each pair writes a guess using the line. Compare guesses. (5 min)

**Debrief line:** "You just trained a model. The sticky notes were your training data, the string was your model, and your guess was a prediction. Next, we'll ask the same question of 705 students from around the world and see if their pattern looks like ours."

**Facilitator notes:**

- Anyone can skip or write a made-up note. Never ask who placed which dot.
- A flat or messy class line is a win: it sets up the question "Is our class too small to see a pattern?" for Part 3.

## Part 2: Ask a question (15 min)

Data science starts with a question, not a spreadsheet. Students learn to spot which questions data can answer and to name the input and the output.

**Teach in 3 minutes:** Every regression question has two parts. The **input** is what you know or change. The **output** is what you want to predict. Give students this sentence frame:

> "I think that when \_\_\_ (input) goes up, \_\_\_ (output) goes up / goes down / doesn't change."

**Mini task: card sort (8 min).** Each team gets eight cards. They sort them into "Testable with data" and "Not testable as written", then circle the input and underline the output on the testable ones.

| Card | Testable with our dataset? | Input column | Output column |
| --- | --- | --- | --- |
| Do students who use social media more sleep less? | Yes | Avg\_Daily\_Usage\_Hours | Sleep\_Hours\_Per\_Night |
| Do students who use social media more have lower mental health scores? | Yes | Avg\_Daily\_Usage\_Hours | Mental\_Health\_Score |
| Do students who sleep more have higher mental health scores? | Yes | Sleep\_Hours\_Per\_Night | Mental\_Health\_Score |
| Do higher addiction scores go with more arguments about social media? | Yes | Addicted\_Score | Conflicts\_Over\_Social\_Media |
| Do older students use social media less? | Yes | Age | Avg\_Daily\_Usage\_Hours |
| Does TikTok make students fail their classes? | Not as written: no grades in the data, and a survey can't prove cause |  |  |
| Is Instagram better than Snapchat? | No, it's an opinion |  |  |
| Do students at our school sleep less than students in this survey? | Not with this dataset alone: we'd need our own data too |  |  |

**Discussion (2 min):** Ask how the two "no" cards could be rewritten to become testable. Example: "Do students who use social media more say it affects their schoolwork?" (That one has a yes/no answer, which comes back in the classification bridge.)

**Mini task: pick and predict (2 min).** Each team picks one pair of columns from the column menu (see facilitator notes) and writes their hypothesis on a sticky note using the sentence frame. Collect these; teams check them at the end of Part 3.

## Part 3: Train your first model (25 min)

Teams use Google Sheets to do what the string did in Part 1. The trendline is the model; how Sheets finds it stays a black box.

**Teach in 3 minutes:** "Sheets looks at every dot and finds the one line that is closest to all of them overall. We won't worry about how. We care about what it tells us."

**Steps (teams follow along on the projector):**

1. Make a copy of the class sheet of the Kaggle dataset. Copy your two chosen columns into a new tab: input in column A, output in column B.
2. Select both columns, then Insert → Chart. Change chart type to Scatter chart.
3. In the chart editor: Customize → Series → check Trendline.
4. Under Label, choose "Use Equation". Also check "Show R²".
5. Add axis titles so anyone can read the chart.

*(Menu names in Sheets shift occasionally; do a dry run the day before and screenshot each step for a cheat sheet.)*

*With 705 students, dots pile up. Columns scored in whole numbers (like Mental\_Health\_Score) line up in stripes; that is normal, not an error.*

**How to read the model without math:**

- **The equation is a recipe.** For y = 2.5x + 10: "Start at 10, and add 2.5 for every 1 more of the input." A negative number in front of x means the output goes down as the input goes up.
- **R² is a fit score from 0 to 1.** It says how tightly the dots hug the line. Classroom rule of thumb: above 0.7 is a strong pattern, 0.3 to 0.7 is a medium pattern, below 0.3 is weak or none.

**Checkpoints (each is a mini task; walk the room and check them off):**

- [ ] Scatterplot made with labeled axes
- [ ] Trendline, equation, and R² showing
- [ ] Model sentence written: "For every 1 more \_\_\_, the \_\_\_ goes up / down by about \_\_\_."
- [ ] Strength rated: strong, medium, or weak
- [ ] Hypothesis sticky note from Part 2 marked: supported, not supported, or unclear

**Fast finishers:** try a second input for the same output (for example, usage hours vs. sleep hours as predictors of Mental\_Health\_Score) and compare which pattern is stronger.

**Connect back:** teams that chose usage hours vs. sleep compare their 705-student line to the class line from Part 1. Same direction? Which would they trust more, and why?

## Part 4: Prediction challenge (20 min)

A model is only useful if it works on cases it hasn't seen. This game introduces training data vs. test data and the idea of error.

**Prep:** Before class, cut 3 random students (rows) out of the Kaggle sheet and keep them on a hidden "answer key" tab. For their column pair, teams see only the input values for these 3 students.

**Steps:**

1. **Predict (6 min).** For each mystery row, teams predict the output. Two ways, pick one:
   - Read it off the chart by eye (easiest).
   - Use the black-box formula: `=FORECAST(new_input, B2:B703, A2:A703)` (Sheets uses the same line to compute the guess).
2. **Reveal (3 min).** Facilitator reads out the real answers dramatically.
3. **Score (4 min).** For each row: error = real answer − prediction. Teams add up the size of their misses (ignore minus signs). Smallest total miss wins.
4. **Break the model (4 min).** Ask teams to predict something far outside their data: the sleep of someone on social media 20 hours a day, or the mental health score at 15 hours. Share the silly answers, like negative sleep or scores below the scale.
5. **Debrief (3 min).** Ask the questions below.

**Debrief questions:**

- Was any prediction perfect? Two students can both scroll 5 hours a day and sleep very differently, so why is some error normal?
- Did teams with a high R² have smaller errors?
- Why did the far-away predictions go wrong? (Key line: "A model only knows the kind of data it was trained on.")

**Mini task output:** each team's total error, written on the board as a leaderboard.

## Part 5: Fooled by data (15 min)

A strong line does not mean one thing causes the other. Students practice being skeptical of their own model.

**Teach in 2 minutes:** "Ice cream sales and sunburns rise together. Does ice cream cause sunburn? No. A hidden third thing, sunny weather, drives both." For fun extras, show a couple of charts from Tyler Vigen's Spurious Correlations website.

**Mini task: detective cards (8 min).** Each team gets four cards. For each, they decide: hidden third cause, reversed direction, or pure coincidence?

| Pattern on the card | Likely explanation |
| --- | --- |
| In our survey, more social media hours go with lower mental health scores | Either direction: heavy use may lower mood, or students who feel low may scroll more. Stress or loneliness could drive both |
| More social media hours go with less sleep | Either direction: phones at bedtime cut sleep, or students who can't sleep scroll more |
| Towns with more firefighters at a fire have more fire damage | Hidden cause: bigger fires bring more firefighters |
| Students who go to tutoring have lower grades | Reversed: students with low grades are sent to tutoring |

**Mini task: the outlier test (5 min).** On a 20-row sample tab, teams add one wildly wrong student (for example, 24 hours of social media and 12 hours of sleep). Watch the trendline and R² jump. Then add the same student to all 705 rows: the line barely moves. Big datasets are harder to fool with one bad point.

**Key takeaways to say out loud:**

- One bad data point can drag a small dataset's model; more data makes the model sturdier.
- "No pattern" (low R²) is a real finding, not a failure.
- Data can support a hypothesis, but it rarely proves a cause by itself.

**Bonus question for this dataset:** every number in it is self-reported. How might students misjudge their own screen time or sleep, and would that make a pattern look stronger or weaker?

## Part 6: Mini project and gallery walk (20 min)

Teams package everything into a one-page finding, like a real data scientist reporting to a boss. They can reuse their Part 3 column pair or pick a new one from the same Kaggle dataset.

**Build (12 min).** Each team fills in this template on a single slide, poster, or Sheets tab:

1. **Question:** What did we want to know?
2. **Hypothesis:** "When \_\_\_ goes up, \_\_\_ goes \_\_\_."
3. **Chart:** scatterplot with trendline.
4. **Model sentence:** "For every 1 more \_\_\_, \_\_\_ changes by about \_\_\_."
5. **Strength:** strong, medium, or weak (with the R²).
6. **One prediction:** "If \_\_\_ were \_\_\_, our model predicts \_\_\_."
7. **Watch out:** one reason the pattern might fool us (hidden cause, outlier, too little data).
8. **Verdict:** supported, not supported, or unclear.

**Gallery walk (8 min).** Laptops or posters stay at tables; teams rotate every 2 minutes. At each stop, visitors leave two sticky notes:

- "I noticed…"
- "I wonder if…" (a new question or a possible hidden cause)

**Close (last minute):** Ask two or three students to share the most surprising finding they saw.

## Optional: bridge to classification

Use this as a 10-minute closer if time allows, or as the opener for the next session. The core message: regression predicts a **number**, classification predicts a **category**, and both follow the same input → model → output pattern.

**Mini task: regression or classification? (4 min).** Read each aloud; students hold up an "R" or "C" card.

| Prediction | Answer |
| --- | --- |
| Tomorrow's high temperature | Regression (a number) |
| Is this email spam or not? | Classification (a category) |
| What a used car will sell for | Regression |
| Which animal is in this photo? | Classification |
| How many minutes until the bus arrives | Regression |
| Will a player make the shot? | Classification (yes/no) |

**Same dataset, new kind of question:** the Kaggle data has a yes/no column, Affects\_Academic\_Performance. Predicting it from daily usage hours is classification: same input, but the output is a category instead of a number. It makes a natural first classifier for the next session.

**Next-session preview: Google Teachable Machine.** Students train an image classifier with a webcam in about 15 minutes (for example, thumbs up vs. thumbs down vs. nothing). It keeps the black-box framing and shows the same lessons from today: the model learns from examples, makes mistakes on unfamiliar inputs, and gets worse with messy or biased training data.

## Facilitator notes

**Prep checklist (about 1 hour the first time):**

- [ ] Download the Kaggle CSV, import it into one shared Google Sheet (File → Import), and make it view-only so teams make copies
- [ ] Cut 3 random rows for Part 4 (the answer key) and make a 20-row sample tab for the Part 5 outlier test
- [ ] Dry-run the Part 3 chart steps and screenshot them into a cheat sheet
- [ ] Print hypothesis cards (Part 2), detective cards (Part 5), and project templates (Part 6)
- [ ] Bring string or spaghetti and sticky notes

**Column menu (all from the Kaggle dataset):**

| Input column | Output column | Starter hypothesis |
| --- | --- | --- |
| Avg\_Daily\_Usage\_Hours | Sleep\_Hours\_Per\_Night | More scrolling, less sleep |
| Avg\_Daily\_Usage\_Hours | Mental\_Health\_Score | More scrolling, lower score |
| Avg\_Daily\_Usage\_Hours | Addicted\_Score | More scrolling, higher score |
| Sleep\_Hours\_Per\_Night | Mental\_Health\_Score | More sleep, higher score |
| Addicted\_Score | Conflicts\_Over\_Social\_Media | Higher score, more conflicts |
| Age | Avg\_Daily\_Usage\_Hours | Older students, less scrolling |

Run every pair yourself in the dry run and note its R². If one pair shows little or no pattern, keep it on the menu so students see that "no pattern" is a real answer. Text columns (Gender, Country, Most\_Used\_Platform, Relationship\_Status) can't go on a scatterplot; save them for the classification session.

**Exit ticket (3 questions, last 2 minutes or start of next session):**

1. In your project, what was the input and what was the output?
2. Your model predicted 80, but the real answer was 70. What was the error?
3. Cities with more ice cream shops have more crime. Do ice cream shops cause crime? What else could explain it?

**Differentiation:**

- **Needs support:** give a pre-made chart with the trendline already on, and fill-in-the-blank sentence frames.
- **Ready for more:** compare two inputs for the same output (which predicts better?), or try the Python version below in Google Colab.

**Common misconceptions to listen for:**

- "The line should go through every dot." (It goes through the middle of the cloud.)
- "A high R² means X causes Y." (It only means they move together.)
- "A wrong prediction means the model is broken." (Some error is always expected.)

**Optional Python version for fast finishers (Google Colab):** the same model in five lines. Students only change the file and column names.

```python
import pandas as pd
from sklearn.linear_model import LinearRegression
df = pd.read_csv("students_social_media.csv")   # rename to match your Kaggle download
model = LinearRegression().fit(df[["Avg_Daily_Usage_Hours"]], df["Sleep_Hours_Per_Night"])   # learn from examples
print(model.predict(pd.DataFrame({"Avg_Daily_Usage_Hours": [7]})))                        # predict a new student
```
