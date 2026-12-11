# Game mechanics and design patterns of leading international kids' learning apps (ages 3-12, as of 2026)

Reading guide for the report writer:
- "(fetched)" = I read the page itself. "(snippet)" = taken from a search-result summary of that page; the page itself was not opened (or returned 403/404), so wording and the exact page a claim sits on are less certain.
- Many "how it works" facts come from the vendors' own help pages or store listings (marketing). Independent sources are mostly Common Sense Media reviews, Joan Ganz Cooney Center interviews, Apple Developer interviews and academic papers.
- Anything I know only from memory and could not source in this session is placed under "Gaps" and labelled "unverified recollection". Do not present those as sourced facts.

## 1. Core loop per app: session structure, how the next activity is chosen, adaptive difficulty, mastery criteria

### Takeaway
The apps fall into three structural families: (a) a guided, linear or adaptive "path" where one big button gives the next activity (Khan Academy Kids, Duolingo ABC, ABCmouse, Teach Your Monster, Prodigy, DragonBox); (b) a free-choice library or menu of activities (PBS Kids Games, Starfall, Montessori Preschool, Endless Alphabet, Lingokids); (c) pure open-ended "digital toys" with no goals at all (Toca Boca, Sago Mini, ScratchJr as a creation tool). Published mastery rules are rare and coarse; the clearest documented ones are "show knowledge of 4 graphemes to leave an island" (Teach Your Monster) and "drop back to prerequisite skills when struggling, spiral review of old content" (Prodigy).

### Cited Findings

**Khan Academy Kids (ages 2-8, free)**
- Pressing play on the home screen sends the child along a "Learning Path" that cycles through topics (math, language arts, social-emotional learning); activities progress based on how the child is doing; the starting point depends on grade level and then progression is tailored to skill level and performance on each lesson (snippet) — [Khan Kids Help Center: How the Learning Path works](https://khankids.zendesk.com/hc/en-us/articles/360041615571)
- A separate free-choice Library holds activities, books, videos and colouring pages; Math, Reading, Logic and Videos sections have adjustable learning levels; a checkmark appears on an activity once finished, whether it was done from the Library or the Path (snippet; exact help article not confirmed) — [Khan Kids Help Center](https://khankids.zendesk.com/hc/en-us/articles/360048828572)
- Scope: reading, math, social-emotional learning and physical development; early-literacy curriculum developed with Stanford learning experts (fetched; vendor) — [Khan Academy blog](https://blog.khanacademy.org/khan-academy-kids-improves-pre-literacy-skills-in-preschoolers-research-confirms/)

**Duolingo ABC (reading, roughly ages 3-8)**
- Fixed linear path: 127 units covering each letter, tracing, reading, rhyming and more; children cannot choose their starting point on the learning path; reviewer suggests it works best "in small doses" (snippet) — [Common Sense Media](https://www.commonsensemedia.org/app-reviews/duolingo-abc-learn-to-read)
- Starts from the very beginning and slowly moves to more complex concepts; games cover letter names and sounds, words beginning with each letter, upper/lower case (snippet) — [Common Sense Education](https://www.commonsense.org/education/reviews/duolingo-abc-learn-to-read)
- Each set of lessons is built around one letter-sound pair (e.g. letter "m", sound "mmm"); phonics is the core (snippet; sponsored article) — [SmartBrief](https://www.smartbrief.com/original/strengthen-early-literacy-skills-with-duolingo-abc)
- Developer claims 700+ hands-on lessons for preschool to grade 2 (snippet; vendor listing) — [App Store](https://apps.apple.com/us/app/learn-to-read-duolingo-abc/id1440502568?l=en)

**Lingokids (ages 2-8)**
- "Playlearning" approach: games, songs, podcasts, videos and activities mixing academic subjects with life skills; languages English, Spanish, Portuguese (fetched; vendor) — [Lingokids blog](https://lingokids.com/blog/posts/efficacy-study-backs-lingokids-playlearning-methodology)
- Free "basic" plan limits the child to three games, songs or videos per day; the company added AI-driven adaptive learning technology under an EU-funded project (snippet) — [CORDIS (EU)](https://cordis.europa.eu/article/id/421664-digital-english-learning-at-your-child-s-own-pace)

**PBS Kids Games**
- A free hub of 280+ separate show-themed games rather than one sequenced curriculum (snippet; store listing) — [PBS Kids Games app page](https://pbskids.org/apps/pbs-kids-games)

**Toca Boca / Sago Mini (open-ended play)**
- Toca Boca describes its products as digital toys: no rules, scores, timers or levels; play itself is the goal (snippet; vendor) — [Toca Boca for parents](https://www.tocaboca.com/for-parents/toca-boca-world)
- Vendor's own distinction: toys have no rules; games have specific rules, a right or wrong way to play, and emphasis on winning and losing (snippet) — [Toca Boca help: digital toy or game](https://tocaboca.helpshift.com/hc/en/16-other-toca-boca-apps/faq/28-a-digital-toy-or-a-game---what-is-the-difference)
- Toca Boca built "interactive objects or bite-sized play environments" picked up like a physical toy; Toca Kitchen simply hands over ingredients to experiment with, in contrast to cooking games with mini-games, points and unlockable challenges (fetched) — [Kill Screen](https://www.killscreen.com/secret-smart-kids-entertainment-give-them-toy-not-game/)
- Sago Mini: no levels or instructions, no text or voiceover, child sets the pace (snippet) — [Kidscreen 2015](https://kidscreen.com/2015/04/09/sago-sago-dishes-on-developing-for-the-preschool-market)
- Important counter-finding (2026): in playtests of Sago Mini Jinja's Garden, a purely open-ended design left children repeatedly asking parents "What should I do?" while wandering past empty gardens; engagement "skyrocketed" when they met a character with a thought-bubble request. The team layered goals back in: nearly every character opens with a visual request, there are in-world checklists and opening cinematics, and after launch main features were changed to unlock through quests while areas stay free to enter (fetched) — [Apple Developer, ADA Q&A](https://developer.apple.com/news/?id=3t6o5jec)
- In multi-day tests children who saw an unavailable item kept it as a "mental checklist" and days later still said "I still need to find X" (fetched) — [Apple Developer, ADA Q&A](https://developer.apple.com/news/?id=3t6o5jec)

**Endless Alphabet / Endless Reader (Originator)**
- Loop: scroll words held in a monster's mouth (alphabetical), pick one, see and hear the word, reassemble it with the phonetic sound of each letter, then watch an animation that acts out the meaning. No objective or goals beyond exploring words; child works at own pace; words are rich vocabulary (e.g. "cooperate", "bellow", "quarrel", "gargantuan") rather than simple phonics words (fetched) — [Common Sense Media](https://www.commonsensemedia.org/app-reviews/endless-alphabet)
- No assessment is built in (snippet) — [Common Sense Education teacher reviews](https://www.commonsense.org/education/reviews/3889086/teacher-reviews)

**Teach Your Monster to Read (Usborne Foundation)**
- Three stages: First Steps, Fun With Words, Champion Reader (snippet) — [What does each game cover](https://www.teachyourmonster.org/teachers/what-does-each-game-cover/)
- Stage 1 world has eight islands played over days or weeks; each island covers four graphemes in the UK "Letters and Sounds" order (island 1: s, a, t, p; island 2: i, n, m, d; island 3: o, g, c, k; island 4: ck, e, u, r; ... island 8: x, y, z, zz). Mastery gate: the child must demonstrate knowledge of the four graphemes to complete an island and move on (PDF read) — [TYMTR Game 1 guide (PDF)](https://www.teachyourmonster.org/wp-content/uploads/2025/12/TYMTR1-gameguide-2025_KL_01.pdf)
- Adaptivity rule: "graphemes that the player has struggled with will come up in the minigames more often" (PDF read) — [TYMTR Game 1 guide (PDF)](https://www.teachyourmonster.org/wp-content/uploads/2025/12/TYMTR1-gameguide-2025_KL_01.pdf)
- Each grapheme is practised with one of four minigames; after a minigame the child blends some of the collected letters into a word; eight tricky words are introduced across the game; a separate Climb game practises segmenting CVC words (PDF read) — [TYMTR Game 1 guide (PDF)](https://www.teachyourmonster.org/wp-content/uploads/2025/12/TYMTR1-gameguide-2025_KL_01.pdf)
- Pacing guidance: Stage 1 is designed to take 22 weeks at 20 minutes of play per week (snippet) — [TYMTR overview](https://www.teachyourmonster.org/teachyourmonstertoread-overview)
- Practice Mode: every minigame is instantly playable with any chosen grapheme; offers a "10-minute Adventure" or a "Single Minigame" (snippet) — [TYMTR Practice Mode](https://teachyourmonster.org/teachers-area/helpful-articles-for-teachers/teach-your-monster-to-read-practice-mode)

**Prodigy Math (grades 1-8)**
- Math questions are embedded in a fantasy RPG ("winning wizard battles") while an adaptive algorithm runs continuously in the background from the first session (fetched; vendor) — [Prodigy blog: Is Prodigy Math adaptive](https://prodigygame.com/blog/is-prodigy-math-adaptive)
- Placement test starts automatically at first login and reruns every January and August; vendor suggests three or four 15-minute sessions to finish; the teacher report groups students as at/above grade, below, or well below, with strand-by-strand breakdown (fetched; vendor) — [Prodigy blog: Placement test](https://www.prodigygame.com/blog/prodigy-placement-test)
- Next-question logic (vendor description, no numeric thresholds): keep the student in the zone of proximal development; drop back to prerequisite skills when a struggle is detected in a specific area; when performance is strong, mark grade-level mastery and move on, possibly above enrolled grade; spiral review keeps re-assessing earlier content while new content is introduced; several skill branches run in parallel (e.g. fractions and bar graphs) (fetched; vendor) — [Prodigy blog: Is Prodigy Math adaptive](https://prodigygame.com/blog/is-prodigy-math-adaptive)
- Teacher-set Assignments, Plans and Test Preps take priority over the adaptive stream; students finish those first (fetched) — [Prodigy blog: Placement test](https://www.prodigygame.com/blog/prodigy-placement-test)

**DragonBox (Algebra 5+/12+, Numbers)**
- Algebra: drag-and-drop puzzles in which pictures and symbols are moved in ways that mirror the rules of algebra; feedback is immediate because it is built into the mechanic (snippet) — [Recess review](https://think.recess.gg/dragonbox-review-teach-your-5-year-old-algebra)
- An adaptive version (Algebra 5+ and 12+ combined) was built for the Algebra Challenge: it adjusts to the student's progression, and each assessment gives the appropriate next step. Mastery is defined operationally: "mastery" = can solve equations like x·a/d + b = c/e; "hard mastery" = can solve equations like a/cx + b/x = d (fetched; organisers' page) — [DragonBox Algebra Challenge](https://dragonbox.com/about/algebra-challenge)
- "Slow learners need up to 5x more material than faster ones to reach mastery" (fetched) — [DragonBox Algebra Challenge](https://dragonbox.com/about/algebra-challenge)
- Numbers (ages about 4-8): three modes: Puzzles (fill given shapes with number characters), Ladder (number line, decimal patterns, addition up to 100, comparing), and a free Sandbox against a number line. No quizzes; the child always drives the activity; activities earn coins used to "buy" more levels (snippet) — [Common Sense Media: DragonBox Numbers](https://www.commonsensemedia.org/app-reviews/dragonbox-numbers)

**ScratchJr (ages 5-7, creation tool)**
- No levels: a library of the child's projects plus a project editor. Stage ("story page") in the centre; large icon buttons add characters, text and backgrounds; up to four pages play in sequence as a multi-scene story; blocks are dragged from a palette (one category shown at a time) into a scripting area and snap together into programs read and played left to right; Green Flag starts, red Stop interrupts (PDF read) — [Flannery et al., IDC 2013](https://sites.bc.edu/devtech/wp-content/uploads/sites/181/2018/02/scratchjr_idc_2013.pdf)
- Guiding principles: low floor and (appropriately) high ceiling, wide walls, tinkerability, conviviality, classroom support (PDF read) — [Flannery et al., IDC 2013](https://sites.bc.edu/devtech/wp-content/uploads/sites/181/2018/02/scratchjr_idc_2013.pdf)
- A 2023 evaluation of usage found that even the oldest, most experienced users still had room to grow (snippet) — [Blake-West & Bers 2023](https://sites.bc.edu/devtech/wp-content/uploads/sites/181/2023/07/ScratchJr-design-in-practice-Low-fl_2023_International-Journal-of-Child-Com.pdf)

**Montessori Preschool (Edoki, ages 3-7)**
- Free-choice menu by category: math, literacy, shapes and colours, drawing, Chinese, code and logic, nursery rhymes, music, practical life (e.g. letter tracing, counting, watering plants) (fetched) — [Common Sense Media](https://www.commonsensemedia.org/app-reviews/montessori-preschool)
- Vendor frames four Montessori fundamentals: self-correction, autonomy, self-confidence, adaptability (snippet; vendor) — [App Store](https://apps.apple.com/app/id1138436619)

**Starfall**
- Phonics-based learn-to-read site/app plus some math; ABC section introduces each letter's sound through animations, pictures, spoken words and simple interactions; Learn to Read section moves through vowel sounds, word families, digraphs and blends with short texts emphasising the pattern being practised; described as more systematic than general game collections; no assignments, student tracking or progress reports (snippet; third-party review) — [Educators Technology](https://www.educatorstechnology.com/?p=209064)
- Rated 4+; free core with a $35/year membership for more activities (snippet) — [Common Sense Media](https://www.commonsensemedia.org/website-reviews/starfall)

**ABCmouse**
- A step-by-step learning path guides children to activities of increasing difficulty; described as "busy but thorough" with a reward store (snippet) — [Common Sense Media](https://www.commonsensemedia.org/website-reviews/abcmouse)

### Inferences
- The dominant pattern for ages 3-7 is "one big play button + a free library": the path removes choice paralysis for non-readers, and the library preserves autonomy. Khan Academy Kids is the clearest documented case.
- Sago Mini's 2026 reversal (open-ended first, then visual requests, checklists and quest-gated features) suggests pure sandbox play under-serves preschoolers unless the world itself proposes small goals. A hybrid "free world + optional visible requests" looks like the current best practice.
- Published adaptivity is simple: (1) repeat the items a child got wrong more often (Teach Your Monster), (2) step down to prerequisites and spiral back (Prodigy), (3) give slower learners more practice material, up to 5x (DragonBox). None of the sources discloses numeric mastery thresholds.
- Gating by a small set (4 graphemes per island) gives frequent, visible completion points for short sessions.

### Gaps
- Khan Academy Kids: the Learning Path help article returned 403; exact adaptivity rules, lesson length and mastery criteria were not obtained.
- Duolingo ABC: no primary source obtained on lesson length or adaptivity. Unverified recollection: lessons are very short (a few minutes) and the path is fixed rather than adaptive.
- Lingokids, ABCmouse, Montessori Preschool: no source found describing how the next activity is selected or any mastery rule. Unverified recollection: Montessori Preschool presents a daily selection of activities; ABCmouse organises its path into numbered levels with many lessons each.
- Prodigy: no numeric mastery criteria published in the pages read; the Zendesk placement guide returned 403.
- Endless Reader was not separately researched; Unverified recollection: it uses the same loop with sight words followed by assembling a sentence.
- PBS Kids Games: no source on whether the hub recommends or sequences games.

## 2. Handling wrong answers: feedback, hints, scaffolding, no-fail design

### Takeaway
Leading apps for young children avoid fail states almost entirely. Errors are handled by (a) making failure impossible (toys, self-correcting puzzles), (b) letting the mechanic itself show the result, or (c) quietly re-queuing the missed item. Only the school-age RPG (Prodigy) is documented as showing the correct answer after a mistake.

### Cited Findings
- Teach Your Monster to Read: the documented response to errors is adaptive repetition — struggled graphemes come up more often in later minigames (PDF read) — [TYMTR Game 1 guide (PDF)](https://www.teachyourmonster.org/wp-content/uploads/2025/12/TYMTR1-gameguide-2025_KL_01.pdf)
- Prodigy: after a wrong answer the student gets feedback that includes the correct answer, then the algorithm serves additional questions to find the right level, dropping to prerequisite skills where needed (fetched; vendor) — [Prodigy blog](https://prodigygame.com/blog/is-prodigy-math-adaptive)
- DragonBox Algebra: feedback is immediate and built into the game mechanic rather than delivered as a right/wrong message; reviewers add that linking the mechanics to formal algebra needs adult scaffolding (snippet) — [Recess review](https://think.recess.gg/dragonbox-review-teach-your-5-year-old-algebra)
- DragonBox Numbers: no quizzes; feedback is spoken by a narrator (snippet) — [Common Sense Media](https://www.commonsensemedia.org/app-reviews/dragonbox-numbers)
- Toca Boca: feedback is the character's reaction, not a score — in Toca Kitchen the diners' reaction to the food is the reward; the article criticises games in which the player "dies" and loses a turn (fetched) — [Kill Screen](https://www.killscreen.com/secret-smart-kids-entertainment-give-them-toy-not-game/)
- Sago Mini: no rewards, ads, or right or wrong answers (snippet) — [MobileSyrup](https://mobilesyrup.com/2019/10/11/sago-mini-international-day-girl-empowerment/); open-ended play lets children test ideas "without fear of consequence" (snippet; vendor) — [Sago Mini](https://sagomini.com/article/learning-through-play-build-real-world-skills-with-sago-mini-world/)
- Sago Mini drops instructions, formal rules and assessment because they are obstacles for the youngest children (fetched) — [Joan Ganz Cooney Center Q&A with Jason Krogh](https://joanganzcooneycenter.org/2014/11/14/qa-with-sago-sagos-jason-krogh/)
- Sago Mini on accidental input: a character that ran toward wherever the finger was held was "too chaotic for preschoolers" because accidental touches caused frustration; the fix was to draw a dotted path while holding and move only when the finger lifts, deliberately slowing the game (fetched) — [Apple Developer, ADA Q&A](https://developer.apple.com/news/?id=3t6o5jec)
- Sago Mini low-stakes economy: "players don't need to build up high numbers of items or currency to complete a challenge. A single coin or a few carrots will do the trick"; plants are fully grown seconds after watering (fetched) — [Apple Developer, ADA Q&A](https://developer.apple.com/news/?id=3t6o5jec)
- Endless Alphabet: no scores, failure states or goals are mentioned; the child simply reassembles the word at their own pace (fetched) — [Common Sense Media](https://www.commonsensemedia.org/app-reviews/endless-alphabet)
- Montessori Preschool: marketed around Montessori "self-correction"; the independent review does not describe how the app responds to mistakes (fetched) — [Common Sense Media](https://www.commonsensemedia.org/app-reviews/montessori-preschool)
- ScratchJr (debuggability as error handling): with unlimited number entry, children typed huge values and produced results they could not debug, so numbers are limited to ranges meaningful in the workspace (snippet) — [Kazakoff slides](https://sites.bc.edu/devtech/wp-content/uploads/sites/181/2018/02/EKazakoff-SRCD-.pdf); testing showed every programming action must have a visible output and must take time to run, so children can connect each block to its effect (PDF read) — [Flannery et al., IDC 2013](https://sites.bc.edu/devtech/wp-content/uploads/sites/181/2018/02/scratchjr_idc_2013.pdf)

### Inferences
- A useful ladder for a designer, from the evidence above: for ages 3-5 make errors impossible or consequence-free (wrong piece simply does not fit or returns); for 5-8 let the item reappear later more often without a penalty screen; for 8-12 it is acceptable to show the correct answer and step down to prerequisites.
- "Protect against accidental touches" is itself a wrong-answer policy: Sago's lift-to-confirm movement implies that committing on finger-up rather than finger-down reduces unintended errors on tablets.
- Constraining the input space (ScratchJr's bounded numbers) is a no-fail technique: it removes states a child cannot recover from.

### Gaps
- No source obtained on exactly what Khan Academy Kids, Duolingo ABC, Lingokids, ABCmouse, Starfall or PBS Kids Games do on a wrong tap. Unverified recollection: most use a gentle "try again" sound, remove or shake the wrong option, and after repeated errors highlight the correct option; Endless Alphabet letters only snap when placed on the correct outline so an error is impossible.
- No source found on hint timing (how many seconds or errors before a hint appears) for any app.
- Duolingo for Schools reportedly prompts a break after repeated wrong answers, but this was not confirmed for Duolingo ABC (snippet only, source page not identified).

## 3. Reward systems and how over-rewarding or distraction is avoided

### Takeaway
There are two camps. Token economies (tickets, coins, badges, avatar and room decoration) are used by ABCmouse, Prodigy, Montessori Preschool, DragonBox Numbers and Teach Your Monster; "intrinsic" designs (Toca Boca, Sago Mini, Endless Alphabet) deliberately use no extrinsic rewards and rely on character reactions and funny animations. The token camp draws the most criticism for distraction, and the documented mitigation is a parental lock on the reward shop.

### Cited Findings
- ABCmouse: tickets are earned per activity, with amounts varying by lesson difficulty and bonus tickets at milestones; tickets are spent in a reward store (snippet) — [Common Sense Media](https://www.commonsensemedia.org/website-reviews/abcmouse); [Brighterly review](https://brighterly.com/blog/abcmouse-reviews)
- ABCmouse criticism (anecdotal, from review blogs and parent comments, not from Common Sense): heavy gamification pulls children off the learning path and into games and rewards; one parent mitigated this by requiring a password to spend tickets so time is not wasted in the shop (snippet) — [Brighterly review](https://brighterly.com/blog/abcmouse-reviews); [App Store reviews](https://apps.apple.com/app/abcmouse-com-early-learning/id586328581)
- Prodigy: badges and in-game rewards for mastering skills; vendor states these keep students playing, which generates more data for the algorithm (fetched; vendor) — [Prodigy blog](https://prodigygame.com/blog/is-prodigy-math-adaptive)
- Montessori Preschool: coins earned by completing activities are spent on decorating an avatar and a classroom; the reviewer notes this is not typical of Montessori and was included "to compensate for the lack of adult feedback" in a real classroom (fetched) — [Common Sense Media](https://www.commonsensemedia.org/app-reviews/montessori-preschool)
- DragonBox Numbers: all activities earn coins used to "buy" more levels, i.e. the reward is more content (snippet) — [Common Sense Media](https://www.commonsensemedia.org/app-reviews/dragonbox-numbers)
- Teach Your Monster to Read: the child creates and customises their own monster ("creating an emotional engagement with their character"); rewards are given for each grapheme and for leaving each island (PDF read) — [TYMTR Game 1 guide (PDF)](https://www.teachyourmonster.org/wp-content/uploads/2025/12/TYMTR1-gameguide-2025_KL_01.pdf); collected tricky-word characters join the monster and can be viewed in the customiser (snippet) — [TYMTR mini games](https://www.teachyourmonster.org/tymtr-mini-games)
- Khan Academy Kids: completion checkmarks on finished activities (snippet) — [Khan Kids Help Center](https://khankids.zendesk.com/hc/en-us/articles/360048828572)
- Duolingo ABC: children progress through levels and collect stories (snippet; App Store editorial) — [App Store story](https://apps.apple.com/id/story/id1504944712)
- Toca Boca: no points, unlocks or scores; open-ended things to do "for the sake of doing them" (fetched) — [Kill Screen](https://www.killscreen.com/secret-smart-kids-entertainment-give-them-toy-not-game/)
- Sago Mini: avoids artificial incentives and scripted characters so children own how they play (snippet; vendor) — [Sago Mini CEO message](https://sagomini.com/article/message-from-the-ceo/)
- Sago Mini (2026): quest-based unlocking was added because it gives children "the satisfying feeling that they built each new area themselves" (fetched) — [Apple Developer, ADA Q&A](https://developer.apple.com/news/?id=3t6o5jec)
- ScratchJr lesson about distraction: in Scratch, young children were drawn to tools giving instant feedback unrelated to their goal, e.g. filling the screen with hundreds of characters via a random-sprite button and never programming them; ScratchJr removed or bounded such features (PDF read) — [Flannery et al., IDC 2013](https://sites.bc.edu/devtech/wp-content/uploads/sites/181/2018/02/scratchjr_idc_2013.pdf)
- Google's guidance for kids' apps: younger children have limited motor skills, focus and patience; use only essential sounds and visuals (snippet) — [Google: Designing engaging apps for kids](https://developers.google.com/building-for-kids/designing-engaging-apps?hl=en)

### Inferences
- Rewards that stay inside the learning fiction (a companion that joins you, a new story, a new area you "built") are reported positively; a separate shop that competes with the lessons is where distraction complaints concentrate.
- Three documented ways to limit reward distraction: make the reward more content (DragonBox Numbers), make it a keepsake tied to the learned item (Teach Your Monster's tricky-word companions), or let parents lock spending (ABCmouse parent workaround).
- Customising one's own character at the start is a cheap, one-off source of attachment that does not require an ongoing currency.

### Gaps
- No source found on streak mechanics in any of the kids' apps listed; none of the pages read mentions daily streaks for the under-8 products. Unverified recollection: Duolingo ABC does not use the main app's streak, hearts or leaderboards.
- No independent study found measuring the effect of the reward systems themselves on learning.
- Khan Academy Kids rewards beyond checkmarks were not sourced. Unverified recollection: the child collects items (toys, hats, bugs) for the host characters after activities.
- Prodigy's membership-gated cosmetic rewards and related criticism were not researched in this session.

## 4. Giving instructions to non-readers

### Takeaway
The verified techniques are: an animated hand that demonstrates the task, spoken prompts ("listen to the sound, then..."), characters showing requests in thought bubbles, icon-only buttons, and wordless design that relies on toy-like affordances. Several top studios use no text and no speech at all.

### Cited Findings
- Montessori Preschool: an on-screen hand demonstrates each task, and instructions are sometimes spoken; the reviewer criticises some step-by-step icons in practical-life activities as too small for young children to recognise (fetched) — [Common Sense Media](https://www.commonsensemedia.org/app-reviews/montessori-preschool)
- Teach Your Monster to Read: every minigame is audio-first — "Listen to the letter-sound, then put sheep in the right pen", "...pick the right blocks to build the spaceship", "Choose the right arrow based on the sound you hear", "...choose the flowers with the correct grapheme" (PDF read) — [TYMTR Game 1 guide (PDF)](https://www.teachyourmonster.org/wp-content/uploads/2025/12/TYMTR1-gameguide-2025_KL_01.pdf)
- Sago Mini: "There's no dialogue either; we lean on visual communication, so our interactions are designed with no spoken or written words"; guidance comes from thought bubbles, opening cinematics and in-world checklists; a dotted line shows where the character will go (fetched) — [Apple Developer, ADA Q&A](https://developer.apple.com/news/?id=3t6o5jec)
- Toca Boca games do not rely on verbal explanations or bloated tutorials (snippet) — [Kill Screen](https://www.killscreen.com/what-designers-can-learn-about-play-children/)
- ScratchJr: literacy was a barrier to Scratch for most K-2 children (second graders found text-labelled blocks more easily than kindergartners or first graders), so ScratchJr uses large icon buttons (cat silhouette, letter A, mountain range), a countable grid as the unit of movement instead of pixels or degrees, and gives visual emphasis through size, position and colour to the two most important areas (PDF read) — [Flannery et al., IDC 2013](https://sites.bc.edu/devtech/wp-content/uploads/sites/181/2018/02/scratchjr_idc_2013.pdf)
- ScratchJr: fine-motor limits (dragging small elements) impede young children; self-regulation and working memory change dramatically between ages five and seven (PDF read) — [Flannery et al., IDC 2013](https://sites.bc.edu/devtech/wp-content/uploads/sites/181/2018/02/scratchjr_idc_2013.pdf)
- DragonBox Numbers: feedback and guidance spoken by a narrator (snippet) — [Common Sense Media](https://www.commonsensemedia.org/app-reviews/dragonbox-numbers)
- Endless Alphabet: swiping, tapping and dragging are described as intuitive and preschool-friendly; the parent section sits behind a gate that non-readers cannot pass (fetched) — [Common Sense Media](https://www.commonsensemedia.org/app-reviews/endless-alphabet)
- Sago Mini designs for as many fingers on screen at once as possible, which made parent-child co-play natural (fetched) — [Joan Ganz Cooney Center](https://joanganzcooneycenter.org/2014/11/14/qa-with-sago-sagos-jason-krogh/)
- Process: Sago Mini playtests roughly once a month, with 20-30 children seeing each app during development (fetched) — [Joan Ganz Cooney Center](https://joanganzcooneycenter.org/2014/11/14/qa-with-sago-sagos-jason-krogh/); ScratchJr gave child user testing the most weight in design decisions (snippet) — [ScratchJr IDC 2015 demo paper](https://sites.bc.edu/devtech/wp-content/uploads/sites/181/2018/02/sjr-demo-idc2015.pdf); Sago's advice: "lead with the interaction design (not the artwork), and playtest early and often" (fetched) — [Apple Developer, ADA Q&A](https://developer.apple.com/news/?id=3t6o5jec)

### Inferences
- Order of preference implied by the sources: affordance (it looks draggable) > demonstration (hand animation) > character request (thought bubble) > short spoken prompt > text. Text is last and avoided for under-7s.
- Using a parent gate that requires reading is the standard way to keep non-readers out of settings and purchases.
- Large touch targets and tolerant multi-touch are not optional for ages 3-5; two independent teams (ScratchJr, Sago Mini) changed designs after observing motor-control problems.

### Gaps
- No source obtained on how Khan Academy Kids, Duolingo ABC, Lingokids, ABCmouse, Starfall or PBS Kids give instructions. Unverified recollection: Khan Academy Kids uses a narrating host character with a tappable repeat; Starfall and Endless Alphabet speak anything that is tapped.
- No source found for idle-prompt timing (how long before a hint hand reappears) in any app.

## 5. Standout mini-game mechanics (letters/phonics, vocabulary, numbers/math, logic, creativity)

### Takeaway
The most praised mechanics make the concept itself the toy: letters that are sounded while being placed, numbers that are bodies you can stack and slice, algebra rules as legal moves on picture tiles, and code blocks that read left to right like a sentence.

### Cited Findings

**Letters / phonics**
- Teach Your Monster (Game 1) minigame set, all "hear the sound, choose the grapheme" with different skins: Herding (put sheep in the right pen), Build (pick the right blocks to build a spaceship), Run (choose the right arrow), Jump (choose flowers with the correct grapheme). Followed by Blending (combine collected letters into a word) and Climb (segment a CVC word into sounds to climb a building) (PDF read) — [TYMTR Game 1 guide (PDF)](https://www.teachyourmonster.org/wp-content/uploads/2025/12/TYMTR1-gameguide-2025_KL_01.pdf)
- Teach Your Monster: Super Jumper — listen to a word and pick the graphemes matching its phonemes to build it; tricky words are "tickled" three times in Stepping Stones before they join the monster; in Champion Reader children must read whole sentences and captions to progress up a mountain (snippet) — [TYMTR mini games](https://www.teachyourmonster.org/tymtr-mini-games)
- Duolingo ABC: letter tracing, letter names and sounds, initial-sound words, upper/lower case matching, rhyming, sight words, collected stories (snippet) — [Common Sense Media](https://www.commonsensemedia.org/app-reviews/duolingo-abc-learn-to-read); [App Store story](https://apps.apple.com/id/story/id1504944712)
- Starfall: each letter gets an animation + pictures + spoken words; decodable short texts matched to the phonics pattern just practised (snippet) — [Educators Technology](https://www.educatorstechnology.com/?p=209064)

**Vocabulary**
- Endless Alphabet: spell the word by reassembling it with the phonetic sound of each letter, then an animation acts out the meaning (e.g. a monster grows to "gargantuan" size); praised for vivid vocabulary and memorable animations, appealing beyond preschool age (fetched) — [Common Sense Media](https://www.commonsensemedia.org/app-reviews/endless-alphabet)

**Numbers / math**
- DragonBox Numbers: number characters for 1-10 inspired by Cuisenaire and Montessori rods; feeding one to another adds (a 3 eats a 5 and becomes an 8); slicing one splits it into smaller numbers (subtraction/decomposition); they stack vertically; praised for relationships between numbers rather than drilling facts (snippet) — [Common Sense Media](https://www.commonsensemedia.org/app-reviews/dragonbox-numbers); [Games for Young Minds](https://www.gamesforyoungminds.com/blog/2018/3/16/dragonbox-numbers)
- Prodigy: curriculum questions as the action inside turn-based wizard battles; fractions start with manipulatives and progress to line plots (fetched; vendor) — [Prodigy blog](https://prodigygame.com/blog/is-prodigy-math-adaptive)
- PBS Kids: interactive-whiteboard games were found to be "a powerful context for children's math learning", with adult mediation key (snippet) — [SRI/EDC pre-K pilot report](https://www.sri.com/wp-content/uploads/2021/12/y2-edc-sri-prek_pilot_full_report_.pdf)

**Logic / algebra / coding**
- DragonBox Algebra: isolate the box (x) by dragging picture tiles according to rules that are the rules of algebra; pictures are gradually replaced by symbols (snippet) — [Recess review](https://think.recess.gg/dragonbox-review-teach-your-5-year-old-algebra); [EdSurge](https://edsurge.com/news/2016-03-13-enter-the-dragonbox-can-a-game-really-teach-third-graders-algebra)
- ScratchJr: jigsaw blocks snapped left to right; a toggleable grid gives a concrete countable unit; instructions are high-level so a goal needs few decomposition steps; up to four pages for multi-scene stories (PDF read) — [Flannery et al., IDC 2013](https://sites.bc.edu/devtech/wp-content/uploads/sites/181/2018/02/scratchjr_idc_2013.pdf)

**Creativity / pretend play**
- Toca Boca: dollhouse-style role play with interactive doll-like objects (tailor, hair salon, tea party, robot lab, kitchen); a world acts as a toolbox to act out as many situations as possible (fetched/snippet) — [Kill Screen](https://www.killscreen.com/secret-smart-kids-entertainment-give-them-toy-not-game/); [Toca Boca for parents](https://www.tocaboca.com/for-parents/toca-boca-world)
- Sago Mini: themes come from routines children really experience (e.g. repeatedly ringing a doorbell at a playdate); a sign the design works is when children "start to talk as if they are the characters"; an inactivity timeout was used so events (trains leaving) do not interrupt open-ended play (fetched) — [Joan Ganz Cooney Center](https://joanganzcooneycenter.org/2014/11/14/qa-with-sago-sagos-jason-krogh/)
- Sago Mini Jinja's Garden: gardening loop with instant growth, single-item trades, character requests (fetched) — [Apple Developer, ADA Q&A](https://developer.apple.com/news/?id=3t6o5jec)
- Montessori Preschool: practical-life activities such as watering plants alongside tracing and counting (fetched) — [Common Sense Media](https://www.commonsensemedia.org/app-reviews/montessori-preschool)

### Inferences
- A reusable recipe from Teach Your Monster: one learning act (hear a sound, pick its symbol) wrapped in four different game skins, then an immediate "use it" step (blend the letters just collected into a word). Variety comes from skins, not from changing the skill.
- The "meaning payoff" (Endless Alphabet's animation after spelling) is the reward and the vocabulary lesson at once; no separate reward layer is needed.
- Embodied quantity (stack = add, slice = subtract) transfers directly to an original design without using any of the source characters.

### Gaps
- No detailed primary description found of Khan Academy Kids, Lingokids, ABCmouse or PBS Kids individual mini-game mechanics.
- Unverified recollection: in Endless Alphabet each letter loops its own sound while being dragged; this specific detail is not in the review read.
- Unverified recollection: DragonBox Algebra's night/day card pairs cancel to represent inverses, and the box turns into "x" over chapters; not confirmed in sources opened.

## 6. Parent features and offline behaviour

### Takeaway
Parent areas typically offer profile and level adjustment, progress views and content restrictions behind a parent gate; time limits are documented only for Montessori Preschool. Offline support is partial almost everywhere: a small offline shelf (Khan Academy Kids), per-game downloads (PBS Kids Games), or a paid tier (Lingokids).

### Cited Findings
- Khan Academy Kids: the Grown-Up section (reached by swiping) lets parents edit the profile, change the learning level from a drop-down, and limit access to sections such as videos; parents can see what the child has been working on (snippet) — [Khan Kids Help Center](https://khankids.zendesk.com/hc/en-us/articles/360048828572); [Khan Academy Kids teachers page](https://www.khanacademy.org/kids/teachers)
- Khan Academy Kids offline: an internet connection is required for all learning content, except a special Library section (an offline shelf of selected books and games) (snippet) — [Khan Kids Help Center](https://khankids.zendesk.com/hc/en-us/articles/360006764812); the store listing describes "dozens" of offline books and games, slightly broader than the help centre wording (snippet) — [App Store](https://apps.apple.com/app/khan-academy-kids-learning/id1378467217)
- Duolingo ABC: progress reports are emailed to the adult who created the account (snippet) — [Duolingo blog](https://blog.duolingo.com/why-doesnt-duolingo-start-with-abcs); developer claims no ads, no in-app purchases, usable offline (snippet; vendor, not independently verified) — [App Store](https://apps.apple.com/us/app/learn-to-read-duolingo-abc/id1440502568?l=en)
- Lingokids: Parents Area with progress reports for up to 4 children, curriculum topics, tips and forums; offline play only in the paid Plus tier; no ads (snippet; vendor) — [App Store](https://apps.apple.com/us/app/lingokids-play-learn-english/id1002043426)
- PBS Kids Games: free, no in-app purchases, no ads (snippet) — [PBS Wisconsin](https://pbswisconsin.org/?p=82366); games can be saved to the device for offline play (snippet) — [PBS announcement](https://www.pbs.org/about/about-pbs/blogs/news/new-app-offers-free-access-to-pbs-kids-games-anytime-anywhere); 280+ games playable with no Wi-Fi per the listing (snippet) — [PBS Kids Games app page](https://pbskids.org/apps/pbs-kids-games); some store reviewers report downloaded games being lost and needing re-download (snippet; user reviews) — [App Store](https://apps.apple.com/us/app/id1050773989)
- Montessori Preschool: dashboard showing what the child is learning plus controls for how long they play; no ads or third-party links (snippet; vendor) — [App Store](https://apps.apple.com/app/id1138436619); children can play without a parent account; the free version shows many subscription prompts, with sign-up behind a parent gate (fetched) — [Common Sense Media](https://www.commonsensemedia.org/app-reviews/montessori-preschool)
- Prodigy: teacher dashboard with placement report, strand breakdown aligned to state curriculum and question-by-question detail per student (fetched; vendor) — [Prodigy blog](https://www.prodigygame.com/blog/prodigy-placement-test)
- Starfall: no student tracking or progress reports (snippet) — [Educators Technology](https://www.educatorstechnology.com/?p=209064)
- Endless Alphabet: requires an internet connection and substantial storage; parent section behind a security screen (fetched) — [Common Sense Media](https://www.commonsensemedia.org/app-reviews/endless-alphabet)
- ScratchJr: parent feedback led to leaving out internet links so children cannot go online by accident (snippet) — [ScratchJr IDC 2015 demo paper](https://sites.bc.edu/devtech/wp-content/uploads/sites/181/2018/02/sjr-demo-idc2015.pdf)
- Sago Mini treats smooth, responsive performance as central: weeks were spent fixing slow startup, choppy motion and old-device support for one app with nearly 4,000 art frames (fetched) — [Joan Ganz Cooney Center](https://joanganzcooneycenter.org/2014/11/14/qa-with-sago-sagos-jason-krogh/)
- ABCmouse: the most serious parent complaints on Common Sense concern cancellation and billing, not content (snippet) — [Common Sense Media user reviews](https://www.commonsensemedia.org/website-reviews/abcmousecom/user-reviews)

### Inferences
- Fully offline operation is rare among the leaders and is a real differentiator; the reported PBS problem (downloads disappearing) shows that reliable persistent storage matters as much as the offline feature itself.
- The minimum credible parent area: per-child profile, adjustable level, simple "what was practised" view, optional play-time limit, all behind a reading-based gate.
- No accounts required for the child to start (Montessori Preschool, Starfall) lowers friction; reports can be an optional layer.

### Gaps
- Time-limit features for Khan Academy Kids, Lingokids, ABCmouse, Duolingo ABC, Prodigy: not found in sources opened.
- Offline behaviour of Toca Boca, Sago Mini, DragonBox, ScratchJr, Teach Your Monster and Starfall apps: not sourced. Unverified recollection: the paid one-off apps (DragonBox, ScratchJr, Teach Your Monster app, Toca single apps) run fully offline once installed.
- Prodigy parent-account reports and goals were not researched (Zendesk page returned 403).

## 7. Published efficacy studies and independent evaluations (with numbers)

### Takeaway
Evidence quality varies widely. The strongest are small or medium randomised trials for Khan Academy Kids (n=49), ABCmouse (n=281 and n=253, company-run) and PBS Kids content (n=197 and a 157-teacher classroom RCT reviewed by What Works Clearinghouse). DragonBox has striking in-game mastery numbers but mixed independent transfer results. Teach Your Monster, Lingokids, Prodigy and Duolingo ABC have weak, vendor-linked or non-outcome evidence; no outcome studies were found for Toca Boca, Sago Mini, Endless Alphabet, Starfall or Montessori Preschool.

### Cited Findings

**Khan Academy Kids**
- Randomised controlled trial, UMass Amherst (David Arnold): 49 four- and five-year-olds from low-income families in Western Massachusetts (median family income $24,000), 10 weeks at home; comparison group used age-appropriate non-literacy apps. Requested dose about 20 minutes/day; actual average use 13 minutes/day. TOPEL overall emergent literacy rose from the 34th to the 47th percentile (+13); phonological awareness from the 23rd to the 47th percentile (+24); comparison group changed by under 1 point. Children using it at least 1 hour/week gained more than double the lower-use children (+6.3 overall, +11.3 phonological awareness). Phonological gains described as comparable to 25 one-to-one tutoring sessions. 0% attrition in the app group. Effect sizes not reported on the page. Published as Arnold et al. (2021), Journal of Children and Media; funded by Overdeck Family Foundation (fetched; vendor summary of a peer-reviewed study) — [Khan Academy blog](https://blog.khanacademy.org/khan-academy-kids-improves-pre-literacy-skills-in-preschoolers-research-confirms/); [UMass Amherst news](https://www.umass.edu/news/article/new-educational-app-shows-promise)

**Teach Your Monster to Read**
- No controlled outcome trial was found. A University of Roehampton REF 2021 impact case study says Roehampton research informed the design and evaluation of the games (design influence and user testing, not reading-outcome data) (snippet) — [REF 2021 impact case study](https://results2021.ref.ac.uk/impact/7c8d1f47-70f3-45ac-8a99-9f1e9d42f162/pdf)
- Reach claim only: over 16 million children supported (snippet; vendor) — [Usborne Foundation](https://www.usbornefoundation.org.uk/teachyourmonstertoread)

**Prodigy Math**
- Johns Hopkins CRRE evaluation commissioned by Prodigy (Prieur & Chen, 2021): significant improvement in math enjoyment scores after three months of use. Vendor also reports a correlation: 10% higher in-game response accuracy associated with 3.7% higher test scores (correlational, not causal) (snippet; vendor) — [Prodigy research page](https://www.prodigygame.com/research)

**DragonBox**
- Algebra Challenge with the University of Washington Center for Game Science (adaptive version): 92.9% of students reached mastery, headline 1.5 hours of play ("nearly 93% ... in under two hours"); Washington 2013: 4,192 K-12 students, 429,053 equations solved; Norway 2014: 36,106 students, 7,675,643 equations; Minnesota 2014: 4,189 students; organisers also state 80% of third graders can learn algebra. Mastery is in-game equation solving; extra resources are offered to teachers to transfer game mastery to pen and paper (fetched; organisers' page; the page lists the same equation count for Washington and Minnesota, which may be a page error) — [DragonBox Algebra Challenge](https://dragonbox.com/about/algebra-challenge)
- Independent results are mixed: secondary summaries report (a) a Carnegie Mellon study finding DragonBox ineffective for equation solving as measured by a typical test, (b) a study of 267 middle schoolers in which DragonBox players did not show greater learning gains than peers on an intelligent tutoring system despite enjoying the game more, and (c) another study reporting significantly higher algebraic-thinking scores and better attitudes versus control. Original papers were not opened; attribution to specific pages below is approximate (snippets) — [EdSurge](https://edsurge.com/news/2016-03-13-enter-the-dragonbox-can-a-game-really-teach-third-graders-algebra); [From Here to There project overview](https://sites.google.com/view/from-here-to-there/project-overview/dragonbox); [Montclair design-based study](https://researchwith.montclair.edu/en/publications/a-design-based-approach-to-playful-algebra-learning-with-dragonbo/)

**Duolingo ABC**
- Education Development Center study (2021, funded by Duolingo): children using the app for nine weeks showed a 28% improvement in literacy scores; also described as gains comparable to two months of kindergarten after two months of use; parents reported more interest in reading. Sample size and controls not found; figures appear in sponsored content (snippet) — [SmartBrief (sponsored)](https://www.smartbrief.com/original/strengthen-early-literacy-skills-with-duolingo-abc)

**ABCmouse (Age of Learning; mostly company-designed studies)**
- Kindergarten at-home RCT: 13 weeks, randomised double-blind, 281 Southern California kindergartners; improved literacy and math, largest benefit for lower-performing children (snippet; vendor brief) — [Age of Learning research brief](https://ageoflearning.com/kindergarten-home-use-research-brief_15)
- Six-month RCT (2023): 253 children randomised, 210 completed pre and post assessments (snippet; vendor brief) — [Age of Learning 2023 RCT brief](https://ageoflearning.com/research/abcmouse-2023-rct-research-brief_rgb_03)
- Summer learning-loss study in Miami-Dade: 999 rising first graders; positive reading impact reported as sustained through the following winter (snippet; vendor) — [ABCmouse research page](https://www.abcmouse.com/learn/?p=61326)
- China English RCT: 113 children; outcomes largely parent-reported (snippet; vendor) — [Age of Learning China brief (PDF)](https://www.ageoflearning.com/case_studies/ABCmouseEnglish_ChinaEfficacyBrief.pdf)

**Lingokids**
- Mexico study with a Universidad Iberoamericana professor: ages 4-6, six weeks, two schools; app group reported as 36.6% more motivated than the traditional-class group; over 83% of students said it was easy and fun. No sample size, no vocabulary test results, no statistics reported on the page (fetched; vendor) — [Lingokids blog](https://lingokids.com/blog/posts/efficacy-study-backs-lingokids-playlearning-methodology)
- UK study with University of Central Lancashire: literacy and math gains of 29% for app users versus 2% for non-users (snippet; vendor, methodology not seen) — [Lingokids research](https://lingokids.com/research)

**PBS Kids (Ready To Learn research by EDC and SRI; content includes games plus video and adult support)**
- 2013 preschool math RCT: 157 teachers' classrooms (New York and San Francisco Bay Area), 10 weeks, up to 2.5 hours/week of a supplement combining videos, digital games, interactive whiteboards, teacher support and hands-on materials; counting, numeral recognition, shapes and patterning increased significantly among 4-5-year-olds from disadvantaged communities; the What Works Clearinghouse review notes one math assessment showed no significant effect (snippets) — [PR Newswire 2013](https://prnewswire.com/news-releases/study-finds-that-use-of-pbs-kids-content-in-the-classroom-improves-early-math-skills-in-preschool-children-231758161.html); [What Works Clearinghouse](https://ies.ed.gov/ncee/wwc/study/90092)
- 2015 home study (one show's media and games): randomised, 197 children aged 4-5, mostly low-income; stronger improvement in ordinal numbers, spatial relationships and 3-D shapes than control (snippet) — [PR Newswire 2015](https://prnewswire.com/news-releases/research-shows-early-math-improvement-with-home-use-of-pbs-kids-series-peg--cat-300181826.html)
- 2012 pilot: adult mediation was key to maximising learning from the media-rich math supplement (snippet) — [SRI/EDC pre-K pilot report](https://www.sri.com/wp-content/uploads/2021/12/y2-edc-sri-prek_pilot_full_report_.pdf)

**ScratchJr**
- Design research rather than outcome trials: baseline observations with about 40 K-2 children in groups of 4 over four half-hour sessions (about 30 continued for four more), then prototype pilots with 18 children and 5 children; kindergartners who only painted or spammed characters in Scratch went on to explore movement, appearance and sound blocks in ScratchJr; second graders built sophisticated animated scenes (PDF read) — [Flannery et al., IDC 2013](https://sites.bc.edu/devtech/wp-content/uploads/sites/181/2018/02/scratchjr_idc_2013.pdf)

**Independent ratings**
- Khan Academy Kids holds Common Sense Media's highest ratings for overall quality, educational value and ease of use (fetched; vendor statement) — [Khan Academy blog](https://blog.khanacademy.org/khan-academy-kids-improves-pre-literacy-skills-in-preschoolers-research-confirms/)
- Endless Alphabet: Common Sense age 3+, ease of play "a lot", educational value "some" (fetched) — [Common Sense Media](https://www.commonsensemedia.org/app-reviews/endless-alphabet)
- Montessori Preschool: "a great collection of educational activities that will grow with your child" (snippet) — [Common Sense Media](https://www.commonsensemedia.org/app-reviews/montessori-preschool)

### Inferences
- Short daily use is enough to show measurable effects in the best study: 13 minutes/day average over 10 weeks (Khan Academy Kids), with a clear dose-response at about 1 hour/week. This supports designing for short sessions rather than long ones.
- In-game mastery does not equal transfer: DragonBox's 92.9% in-game figure sits beside independent studies finding no advantage on conventional tests. A designer should include explicit bridging to the school notation and treat in-app mastery data cautiously.
- Adult mediation repeatedly appears as a multiplier (PBS pilot; DragonBox reviewers), which argues for light prompts that help a parent talk with the child.
- Most vendor numbers (Lingokids, Prodigy, Duolingo ABC, ABCmouse) lack published sample sizes, effect sizes or independent replication and should be reported as vendor claims.

### Gaps
- Khan Academy Kids: effect sizes not obtained (journal article not opened). Any later WestEd or other studies were not found in this session.
- Teach Your Monster to Read: no outcome study located; the vendor "how is it educational" page returned 404.
- Duolingo ABC: the original EDC report (sample size, design) was not located; the source page returned 403.
- DragonBox: the original Carnegie Mellon paper and the 267-student study were not opened; which secondary page carries each claim is not confirmed.
- No efficacy studies found for Toca Boca, Sago Mini, Endless Alphabet/Reader, Starfall or Montessori Preschool.
- GDC talks/postmortems and Children's Technology Review were not reached; Joan Ganz Cooney Center material was limited to one Sago interview.
- WestEd's ABCmouse summer study was described as independent but its results were not retrieved.
