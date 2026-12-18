# Speech rate, repetition, synthetic voices and music for young children's language and reading learning (ages 3–10)

Context: Piper on-device TTS (vi + en), Web Audio generated music, no audio files. The owner reports the current reading is too fast for small kids and suggests a second, slower reading.

Search budget note: about 16 tool calls. PMC and Macquarie PDF pages were blocked (reCAPTCHA / 403), so several numbers come from search-result summaries of the papers rather than the full texts. These are marked "(secondary)".

## 1. Child-directed speech rate, slowing, repetition and pauses

### Takeaway
Slower speech helps young children recognise and learn words, but only up to a point. In Song, Demuth & Morgan (2010), slowing helped 19-month-olds; pitch range did not. Slowing to about 2/3 of normal rate (about 5.0 → 3.4 syll/s) helped later comprehension in children with language impairment. Slowing too far, or slowing whole sentences, can hurt real-time processing. Practical recipe: normal-but-clear first reading, then a slower repeat of the key word or phrase with pauses. Do not slow everything heavily.

### Cited Findings
- Song, Demuth & Morgan (2010, JASA) varied three features of infant-directed speech separately for 19-month-olds. Slow speaking rate and vowel hyper-articulation significantly improved word recognition. Wide pitch range did not. — [Song et al. 2010, PMC2921436](https://pmc.ncbi.nlm.nih.gov/articles/PMC2921436) (secondary: abstract-level summary; full text blocked)
- A later Dutch/Mandarin study ("IDS is not always slower") used manipulated stimuli at 1.94 vs 3.88 syllables/s, i.e. a 2× slowing. It reports that in one paradigm, 19-month-olds found the target picture faster and more accurately with typical child-directed speech than with a version twice as long. Extreme slowing (×2) can therefore hurt. — [Leiden repository](https://scholarlypublications.universiteitleiden.nl/access/item%3A3239298/download); [Leiden item 2952179](https://scholarlypublications.universiteitleiden.nl/access/item%3A2952179/download) (secondary)
- Reviews describe infant-directed speech as having a slower articulation rate than adult-directed speech (syll/s, pauses excluded). Bernstein-Ratner (1985) found slower rates, in words/min with pauses included, in speech to toddlers aged 17–20 months. — [Leiden review](https://scholarlypublications.universiteitleiden.nl/access/item%3A3239298/download) (secondary)
- The slowing is not uniform. Japanese mothers slowed only in phrase-final and utterance-final positions (Martin et al. 2016). Swedish CDS is slower only for the youngest children, and rate rises with child age. Chinese CDS was found to be faster than adult-directed speech. — [Swedish CDS arXiv 1706.03216](https://arxiv.org/pdf/1706.03216); [Han 2024 Speech Prosody](https://discovery.ucl.ac.uk/10199390/1/han24_speechprosody.pdf); [Cambridge JCL maternal rate](https://www.cambridge.org/core/journals/journal-of-child-language/article/change-in-maternal-speech-rate-to-preverbal-infants-over-the-first-two-years-of-life/F729D7983EB712788E1063505215EAB5)
- Montgomery (2004) studied children with SLI. Speech was digitally slowed to 2/3 rate, from a mean of 5.0 to 3.4 syllables/s. Slowing hampered on-line (real-time) comprehension but helped off-line comprehension. — [Lund/Haake et al. PDF](https://lup.lub.lu.se/search/files/2053614/4279978.pdf); [Frontiers Lang Sci 2024](https://frontiersin.org/articles/10.3389/flang.2024.1394742/full) (secondary)
- Love, Walenski & Swinney (2009) studied typically developing children aged 5–13. At a slowed rate, automatic syntactic parsing broke down, but pronoun interpretation improved. — [PMC2768596](https://pmc.ncbi.nlm.nih.gov/articles/PMC2768596) (secondary)
- Abbott, Nip & Love (2024) studied 14 children with DLD. Slowed sentences gave priming for pronouns, but the effect did not extend to final comprehension. — [Frontiers Lang Sci 2024](https://frontiersin.org/articles/10.3389/flang.2024.1394742/full)
- Ellis Weismer & Hesketh (1996): a fast speaking rate hurt word learning in children with SLI, but a slow rate did not necessarily help. Horohov & Oetting (2004): children with SLI learned new words better from a story read at a slower rate, while reading rate made no difference for typically developing children. — [ASHA JSLHR 2004](https://pubs.asha.org/doi/10.1044/1092-4388(2004/083)); [PMC3032818](https://pmc.ncbi.nlm.nih.gov/articles/PMC3032818) (secondary)
- Children with SLI find naturally or artificially accelerated speech harder than peers do. — [PMC5786310 (PLOS One 2018)](https://pmc.ncbi.nlm.nih.gov/articles/PMC5786310)
- Repetition: Horst, Parsons & Bryan (2011) read storybooks to 3-year-olds 3 times over one week. Hearing the same stories repeatedly ("contextual repetition") greatly improved recall and retention of new word–object pairs. The proposed reason is lower attentional load. — [Frontiers Psychol 2011](https://www.frontiersin.org/articles/10.3389/fpsyg.2011.00017/text); [PMC7229709](https://pmc.ncbi.nlm.nih.gov/articles/PMC7229709)

### Inferences
- Adult conversational rate is about 5 syll/s (Montgomery's baseline). A sensible target for ages 3–6 is about 3.5–4 syll/s, which is roughly 0.7–0.8× adult speed. In Piper this means `length_scale` ≈ 1.25–1.4. For ages 7–10, use about 0.85–0.9×.
- A second "slow repeat" is supported, but avoid ×2 slowing (≈ `length_scale` 2), which hurt word recognition. For the repeat, slow only the key word or phrase (≈ 0.6–0.7× speed) and lengthen the final syllable. Insert a pause of about 0.5–1 s before and after the target word, rather than stretching every syllable. This matches natural CDS, which slows mainly at phrase ends.
- Fast speech harms the weakest learners most, and slow speech rarely harms understanding afterwards. That makes "default slower + parent speed slider" a low-risk choice.
- Repetition of the same story or text across sessions is strongly supported. Reuse the same sentences rather than generating new wording each time.

### Gaps
- No clean syll/s values were found for CDS to 3–6-year-olds side by side with adult-directed speech, and none for Vietnamese CDS.
- No study was found on the optimal pause length between words for children. The 0.5–1 s figure above is an inference.
- The exact Song 2010 stimulus rates and effect sizes were not retrieved because the full text was blocked.

## 2. Reading instruction: modelled reading rate, read-along with highlighting, fluency norms

### Takeaway
Use Hasbrouck & Tindal (2017) median oral reading fluency (ORF) to pace English read-along. Approximate medians: G1 winter about 60 words correct per minute (wcpm), G2 spring about 100 wcpm, G3 spring about 112 wcpm. Narration synced with text highlighting and repeated exposure helps early reading. No official Vietnamese words-per-minute norms were found.

### Cited Findings
- Hasbrouck & Tindal (2017) 50th-percentile wcpm:
  - Grade 1: winter 60, fall 29.
  - Grade 2: fall 50, winter 84, spring 100.
  - Grade 3: fall 83, winter 97, spring 112.
  - The 2017 figures are higher than 2006 (G1 fall: 29 vs 23).
  - A child scoring 10 or more wcpm below the 50th percentile on unpracticed grade-level text needs fluency support.
  - Sources: [Reading Rockets 2017 chart](https://www.readingrockets.org/topics/fluency/articles/fluency-norms-chart-2017-update); [Ohio DoE PDF](https://education.ohio.gov/getattachment/Topics/Learning-in-Ohio/Literacy/Literacy-Academy/2024-Literacy-Academy/2017-ORF-NORMS-PDF.pdf.aspx?lang=en-US). The G4–G6 rows exist in the PDF but were not extracted here.
- Narration with per-character highlighting: 4-year-olds in Japan were given intensive exposure to an iPad picture book with professional narration, where each character turned red as it was spoken. This supported reading-ability development. It is a small, case-based design. — [PMC4014672](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4014672/)
- Effects of e-book enhancements:
  - Enhancements aligned with narration (motion, nonverbal sound) improved word learning versus static e-books, especially in an L2. Children with lower proficiency gained less. — [NAEYC overview](https://www.naeyc.org/resources/pubs/yc/may2016/ebooks-for-children); [Hawaii LLT](https://scholarspace.manoa.hawaii.edu/server/api/core/bitstreams/0fbc4d4d-48d8-4b1a-a006-27a10cbd3bdc/content)
  - The largest gains come with an adult co-reading (Segal-Drori et al. 2010). — same NAEYC source
  - Irrelevant interactive features did little for word learning. — same NAEYC source
- Vietnamese: the 2018 curriculum asks grades 1–2 to read "đúng với tốc độ phù hợp" (correctly, at a suitable speed). This is a qualitative goal; no number is given in the sources retrieved. A study of grades 1–2 children with reading difficulties tracked oral reading speed and error % every 2 weeks. — [vjol.info.vn](https://vjol.info.vn/DHSP-GD/article/download/113001/95442/); [tcgd](https://tcgd.tapchigiaoduc.edu.vn/index.php/tapchi/article/download/3837/1200/2407)

### Inferences
- The modelled read-along pace should sit near or just above the child's grade median, not adult narration speed (adult audiobooks are about 150–160 wpm; this figure is not sourced here). Suggested model pace:
  - G1: about 60–80 wpm
  - G2: about 90–100 wpm
  - G3: about 110 wpm
  - Ages 3–5 listening only: use the slow child-directed setting from section 1.
- Recommended pattern: first a fluent model read at grade pace with word-by-word highlighting (Piper phoneme timings can drive this). Then the child can tap any word to hear it slowly. Re-read the same passage on later days.

### Gaps
- No official MOET tiếng/phút (syllables per minute) norm was found. The commonly quoted 40–60 (lớp 1) and 60–70 (lớp 2) figures could not be verified. Check the TT 27/2020 assessment guidance or the Tiếng Việt textbook teacher guides.
- Hasbrouck & Tindal G4–G6 values were not extracted.
- No study was found that compares modelled-reading speeds directly for children.

## 3. Synthetic vs human voices for children

### Takeaway
Modern TTS can be intelligible to preschoolers, but older robotic TTS (DECtalk) was harder for them. Expressive prosody matters more than whether the voice is human or synthetic. An expressive voice raised engagement, story retelling and vocabulary in preschoolers compared with a flat TTS-like voice.

### Cited Findings
- Preschoolers (n = 18) repeating single words identified significantly more words from human recordings and AT&T Natural Voices than from DECtalk. Accuracy improved with exposure, and DECtalk showed the largest practice effect. — [PubMed 22564904](https://www.ncbi.nlm.nih.gov/pubmed/22564904); [UMN record](https://experts.umn.edu/en/publications/synthesized-speech-intelligibility-and-early-preschool-age-childr/)
- Kory Westlund et al. (2017, Frontiers Hum Neurosci) studied 45 preschoolers (mean age about 5, including ELL/bilingual children). A robot read stories in either an expressive voice or a flat, classic-TTS-like voice. With the expressive voice, children were more engaged, told longer stories at delayed retell, and identified target vocabulary better (among children who answered questions). Liking was equal in both conditions. — [Frontiers 2017](https://www.frontiersin.org/articles/10.3389/fnhum.2017.00295/text); [MIT project page](https://robots.media.mit.edu/portfolio/robot-vocal-expressivity/)
- A U-Michigan thesis compared an AI voice agent with a human partner on story listening comprehension (G3 level). Children were equally verbally engaged with both, but the author concludes the AI was not yet as effective as a human at scaffolding comprehension. — [Deep Blue thesis](https://deepblue.lib.umich.edu/bitstream/handle/2027.42/193935/astridhu.pdf?sequence=1)
- Reviews: children perform similarly to adults with synthetic speech, though sometimes at lower levels. Long-term learning effects are unclear. Synthetic speech has less prosodic variability than human speech. — [LUCS-176](https://www.lucs.lu.se/fileadmin/user_upload/project/lucs/LUCS-pub/LUCS-176.pdf); [Frontiers Robotics & AI 2025](https://public-pages-files-2025.frontiersin.org/journals/robotics-and-ai/articles/10.3389/frobt.2025.1725423/pdf)

### Inferences
- Choose the most expressive Piper voices, test them with children, and keep one consistent "companion" voice per language. Short familiarisation helps intelligibility, as the practice effect shows.
- Add prosody by text design: exclamations, questions, and short sentences. Piper offers some control through `noise_scale` and `noise_w` (higher values give more variation). Avoid the monotone that comes from long sentences.
- A parent or adult co-listening still adds value. Prompts for the parent could go in the parent area.

### Gaps
- No study was found that tests neural TTS (VITS/Piper-class) against a human narrator on children's learning outcomes.
- No study was found on Vietnamese TTS with children.

## 4. Songs, chants and rhythm for language learning; tempo

### Takeaway
Singing helps verbatim memory for foreign-language phrases: about 2× better recall than speaking in adults (Ludke et al. 2014). Songs help EFL vocabulary in preschoolers, but explicit teaching gives more durable gains. Music and rhythm training have only a small effect on phonological awareness (d ≈ 0.2). Children prefer faster tempos, but no evidence-based BPM norm for nursery rhymes was found.

### Cited Findings
- Ludke, Ferreira & Overy (2014, Memory & Cognition): adults learned 20 Hungarian phrases by listen-and-repeat while speaking, rhythmic speaking, or singing. The singing group performed about twice as well as the speaking group, and also better than rhythmic speaking, with better long-term recall. — [Full text PDF](https://ferreiralab.faculty.ucdavis.edu/wp-content/uploads/sites/222/2015/05/Ludke-et-al.-2014_SingingForeignLanguage_Mem-Cog.pdf); [PubMed 23860945](https://pubmed.ncbi.nlm.nih.gov/23860945/)
- Coyle & Gómez Gracia (2014) studied songs used to teach L2 English vocabulary in Spanish preschoolers. They are cited as finding that singing helped children learn L2 English words. — [Scribd copy](https://www.scribd.com/document/659136488/Using-songs-to-enhance-L2); [RCM 2021](https://researchonline.rcm.ac.uk/id/eprint/2112/1/LTR-20-0192.R3_MMI%20nov%202021%20FINAL.pdf) (secondary; receptive vs productive numbers not retrieved)
- 9–12-year-old Iranian EFL learners: song and non-song instruction both improved vocabulary significantly. — [DOAJ 2016](https://doaj.org/article/1508ea08bd03451395d807e228b44dca)
- Italian study (2022): vocabulary improved in both song and explicit conditions, but explicit teaching gave more durable gains. — [MDPI Languages 2023/ref](https://mdpi.com/2226-471X/8/3/219) (secondary)
- Gordon, Fehd & McCandliss (2015) meta-analysis: music training improves phonological awareness with a small effect (d ≈ 0.2). Longer training is needed. Tierney & Kraus (2013) found no compelling link between music training and reading. — [PMC4664655](https://pmc.ncbi.nlm.nih.gov/articles/PMC4664655)
- Rhythm sensitivity predicts phonological awareness, for example in 10-year-olds with dyslexia. Bhide et al. (2013) found that linking non-linguistic rhythm to language rhythm aided literacy. A 2025 phonics + rhythm intervention improved rhythm skills (d = 0.57). — [Frontiers 2015](https://www.frontiersin.org/articles/10.3389/fpsyg.2015.01777/full); [Frontiers Hum Neurosci 2025](https://www.frontiersin.org/articles/10.3389/fnhum.2025.1636278/full) (Bhide secondary)
- Tempo:
  - Younger children prefer faster tempos, and the range of tempos they can synchronise to widens with age. Children preferred the fastest tempi within a set, older children preferred slower ones, and infants showed no detectable preference. — [PMC6531910](https://pmc.ncbi.nlm.nih.gov/articles/PMC6531910); [SAGE PMS 2004](https://journals.sagepub.com/doi/10.2466/pms.98.1.325-339)
  - Adults' preferred music tempo ranges from 67 to 150 BPM. — [PMC9713942](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9713942/)
  - One toddler's favourite song was about 119 BPM (anecdotal). — [Frontiers 2019](https://dx.doi.org/10.3389/fpsyg.2019.01073)

### Inferences
- Use code-generated chants and songs for set phrases, such as the alphabet, greetings, counting and phonics patterns. Put the target words on the strong beats, repeat the same tune many times, and use one tune per lesson family.
- Suggested tempo, not evidence-fixed: about 90–110 BPM for chants with words, so the sung syllable rate stays near child-directed speech (about 2–4 syll/s). About 110–130 BPM suits movement or play songs for younger kids. Offer a slow version (about 70–80 BPM) when introducing new words, matching the "slow repeat" from section 1.
- Do not rely on songs alone. Pair them with explicit picture–word teaching and retrieval, because explicit teaching gave more durable gains.

### Gaps
- Schön et al. (2008) on songs aiding speech segmentation was not retrieved.
- No measured tempo survey of nursery rhymes and no empirical BPM recommendation for children's learning songs was found.
- No receptive vs productive effect sizes were retrieved for Coyle & Gómez Gracia.

## 5. Generated music (Web Audio): loudness, timbre, overstimulation

### Takeaway
The WHO-ITU safe-listening standard sets a child mode of 75 dBA averaged over 40 h/week, versus 80 dBA for adults. It also recommends parental volume controls, under about 1 h/day of personal audio, and volume at no more than about 60% of maximum. Some e-book studies found that background music or sounds moderated, or reduced, word learning for vulnerable children. Keep music under the voice and optional.

### Cited Findings
- WHO-ITU H.870 safe listening standard:
  - Child mode: 75 dBA for 40 h/week. Adult mode: 80 dBA.
  - Devices warn as the weekly allowance nears and then reduce volume.
  - Parental volume control should be password-protected.
  - Sources: [WHO publication](https://who.int/publications/i/item/9789241515276); [ITU standard PDF](https://itu.int/en/ITU-D/Digital-Inclusion/Documents/Safe_listening_standard.pdf); [NIDCD](https://noisyplanet.nidcd.nih.gov/have-you-heard/new-international-standard-personal-audio-devices-aims-your-hearing-safe)
- WHO advice: take listening breaks, keep personal audio use under about 1 h/day, and set volume to no more than 60% of maximum, adjusted in a quiet room. — [WHO media toolkit](https://cdn.who.int/media/docs/default-source/documents/health-topics/deafness-and-hearing-loss/j0041_mls_whd_media_tookit_singles_web_v12.pdf); [CBC](https://www.cbc.ca/1.2975641)
- For children with severe language impairment, the presence of music or sounds moderated word learning from e-books. — [NAEYC/e-book summary](https://www.naeyc.org/resources/pubs/yc/may2016/ebooks-for-children) (secondary)

### Inferences
- The app cannot measure dB SPL. Approximate safety by:
  - capping master gain, for example music bus ≤ about −18 to −20 dBFS and speech peaks ≤ about −3 dBFS
  - ducking music by 10–15 dB, or pausing it, whenever TTS speaks or a word is being taught
  - a parent volume setting
  - a "music off" default inside reading and phonics lessons
- Timbre: soft sine or triangle waves with a low-pass filter (about 2–4 kHz), slow attacks (≥ 20–50 ms), no harsh square or sawtooth waves, consonant pentatonic scales, sparse texture. Avoid sudden loud stingers. These are design inferences, not sourced.

### Gaps
- No peer-reviewed guidance was found on synthesised timbres for children, or on how much background-music density counts as overstimulation in learning apps.
