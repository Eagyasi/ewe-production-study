# Ewe production study (speech rate)

Online recording task built with jsPsych, using the same interface and code as the Ewe nasal study (`ewe-speech-study`) and the Gurune production study. Participants read the 60 target words of the lab study, each in the carrier sentence **"Xlé ___ zí èvè"**, twice: **Part 1 (Normal)** at a normal, comfortable speed and **Part 2 (Fast)** faster than their normal speaking rate, while still saying every word clearly. That is 120 recordings per participant.

The 60 words come from the lab list (`Sample stimulus.csv`): twelve target consonants (b p gb kp g k t d s z ts dz) with the vowels i u a e o. The stimulus numbers are the lab study's numbers.

- Live link (real participants): https://eagyasi.github.io/ewe-production-study/
- Test link (practice runs; nothing is uploaded and no number is used; the last page plays back every recording and offers the data CSV): https://eagyasi.github.io/ewe-production-study/?test
- Short test: https://eagyasi.github.io/ewe-production-study/?test&short=5 reads only the first 5 items in each part.

**Orders.** Every participant gets a new random order, and each part is shuffled separately. The same target consonant never comes twice in a row and the same word is never read twice in a row, including across the break between the parts. The order comes from a random seed that is saved as `order_seed` in the data, START and COMPLETE files, so any participant's order can be rebuilt. Adding `?seed=12345` to the link (with `?test`) shows the order for that seed.

## Flow

If the link is opened inside another app (Facebook, Messenger, Instagram and similar), a page first asks the person to open it in Safari or Chrome and offers a Copy button. They can still choose to continue. Nothing is saved on that page.

1. Consent. This is the UWM IRB consent form (`Consent form_REV2.docx`), simplified for an online study, with no payment or extra credit. Same wording as the nasal study.
2. Sex and age range.
3. Browser check.
4. Microphone permission.
5. Instructions (normal speed; some words are not real Ewe words).
6. **Sound check.** The participant reads one sentence, and the recording volume is set from it. The volume stays fixed for the whole study. It is lowered only if the participant starts to get too loud.
7. Two practice sentences (xílí, náká). The participant can listen to each and record it again.
8. Part 1 (Normal), 60 sentences.
9. Rest screen with the fast-speech instruction.
10. Part 2 (Fast), 60 sentences.
11. Saving, then the participant number.

Under every sentence a reminder says "Normal speed" or "Faster than normal", and "Do not pause between words."

**Interruptions (phones).** A call, alarm or notification sound can take the sound away from the page. The recording in progress is ended at once, a screen says it was interrupted, the participant's tap on Continue restarts the sound, and the same sentence is read again. The interrupted reading is logged with `interrupted` = the reason and `kept` = false. The microphone page asks phone users to turn on Do Not Disturb.

During each recording a green bar moves with the voice. There is a quiet **Read it again** button for pauses or mistakes. A participant can read a sentence up to 3 times, and only the last reading is saved. If no voice is heard, the participant is asked to read the sentence again.

## Data collection (live link)

Recordings go to the researcher's Google Drive through DataPipe (pipe.jspsych.org). The experiment ID is in `config.js`. Files appear in the folder DataPipe › this experiment. Each WAV is uploaded as soon as it is recorded, and failed uploads are retried.

Files per participant (the 8-character session code links them):

- `START_<session>.csv`: someone agreed to the consent and turned on the microphone. `in_app` names the app if the link was opened inside one (facebook, messenger, instagram, other_app); empty means a normal browser.
- `STEP_<session>_1_instructions.csv`, `STEP_<session>_2_sound_check.csv`, `STEP_<session>_3_practice.csv`: saved as the participant finishes each of these steps, with the time and the number of sound-check tries. For an unfinished session with no recordings, the last file shows where the person stopped (for example, 1 but no 2 = stopped at the sound check). If one of these small files cannot be sent it is skipped.
- `<session>_<order>_<rate>_s<num>_<target>_<vowel>.wav`: one file per sentence, for example `7p36xg45_073_Fast_s09_kp_u.wav` (73rd recording of the session, Part 2, stimulus 9 súkpú).
- `<session>_data_part1.csv`: the trial log after Part 1, in case someone stops early.
- `<session>_data.csv`: the full trial log.
- `COMPLETE_<R###>_<session>.csv`: the participant finished. It also holds sex, age range, microphone type, sample rate and recording volume.

Participant numbers (R001, R002, ...) come from DataPipe's sequential condition counter. A number is given only after every recording has arrived, so people who quit never use one. `UNNUMBERED` means DataPipe could not be reached for a number.

Your own finished runs on the live link use up a number, so use the test link for practice.

## Recording quality

- **WAV, mono 16-bit, at the microphone's own sample rate** where the browser allows it, so the audio is not resampled.
- The browser's echo cancellation, noise suppression and automatic gain are switched off.
- **Fixed recording volume** is set by the sound check (target level 0.12, maximum gain ×20). The volume drops only if a reading comes close to clipping.
- **Margins.** Each file starts with 0.5 s of sound from before the sentence appeared and runs 0.4 s past Done.
- **Columns in the CSV:**
  - Item: `num`, `target`, `word`, `sentence`, `place` (Labial, Labio-Velar, Velar, Alveolar), `ctype` (Other, Doubly-Articulated, Affricate), `voicing`, `vowel_quality`, `vowel`, `target_ipa`, `manner` (stop, fricative, affricate).
  - Design: `block` (1, 2), `rate` (Normal, Fast), `position` (within the part), `order` (within the session), `trial_id` (N_T01 … F_T60), `order_seed`.
  - Recording: `gain_used`, `level_peak`, `voice_ms`, `heard`, `attempt`, `read_again`, `interrupted`, `kept`.
  - WAV measures: `wav_peak_dbfs`, `wav_clipped_samples`, `wav_speech_level_dbfs`, `wav_noise_floor_dbfs`, `wav_snr_db`, `wav_sample_rate`.
  - Microphone: `mic_type`. The microphone's name is never saved, because it can contain a person's name.
- File names are plain ASCII: the stimulus number, target letter(s) and vowel letter identify the word.

## Files

- `index.html`: loads jsPsych 8 from unpkg and the scripts below.
- `config.js`: settings.
- `text.js`: all wording.
- `stimuli.js`: items, coding and the random orders.
- `wav.js`: WAV recorder.
- `recorder-worklet.js`: audio capture with the 0.5 s pre-roll.
- `experiment.js`: the timeline.

For local testing, use an HTTP server and open localhost. Microphone access requires localhost or HTTPS.
