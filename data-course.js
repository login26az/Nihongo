/* Japanese 1 course plan: 36 weeks in 3 terms.
   task = [text, check, link]; check is null for tasks you tick yourself, or one of:
   rows:<h|k>:<row+row…>  lesson:<n>  story:<i>  talk:<i>  deck:<key>  speed:<type>:<min>
   matchany:<type>  notes:<prefix>:<n>  kanji:<n learned>  kanjiseen:<n started>
   quiz = the Friday quiz (same shape as a task); test = key into COURSE_TESTS */
const RW_=(s,...r)=>'rows:'+s+':'+r.join('+');
const B_=n=>Array.from({length:n},(x,i)=>'basic'+i);
const D_=['daku0','daku1','daku2','daku3','daku4'],Y_=Array.from({length:11},(x,i)=>'yoon'+i);
const COURSE=[
/* ---- Term 1 ---- */
{t:'Hiragana あ–そ',tasks:[['Start rows あ, か and さ in Review',RW_('h','basic0','basic1','basic2'),'#review'],['Trace each new one on the Kana chart pad',null,'#kana']],quiz:['Listening, hiragana: 8 of 10',null,'#listen']},
{t:'Hiragana た–ほ',tasks:[['Start rows た, な and は',RW_('h','basic3','basic4','basic5'),'#review'],['Word reading every day',null,'#reading']],quiz:['Listening, hiragana: 8 of 10',null,'#listen']},
{t:'Hiragana ま–ん and voiced sounds',tasks:[['Start rows ま to ん',RW_('h','basic6','basic7','basic8','basic9','basic10'),'#review'],['Start the voiced hiragana ゛ ゜',RW_('h',...D_),'#review'],['Pass Lesson 1','lesson:1','#lesson-1']],quiz:['Lesson 1 quiz: 4 of 5','lesson:1','#lesson-1']},
{t:'Combinations, small っ, long vowels',tasks:[['Start the combinations (きゃ, しゅ…)',RW_('h',...Y_),'#review'],['Pass Lesson 2','lesson:2','#lesson-2'],['Drill your trouble cards',null,'#drill']],test:'u1'},
{t:'Katakana ア–ソ',tasks:[['Switch on Katakana in Review','deck:k','#review'],['Start rows ア, カ and サ',RW_('k','basic0','basic1','basic2'),'#review'],['Pass Lesson 3','lesson:3','#lesson-3']],quiz:['Lesson 3 quiz: 4 of 5','lesson:3','#lesson-3']},
{t:'Katakana タ–ン',tasks:[['Start rows タ to ン',RW_('k',...B_(11).slice(3)),'#review'],['Pass Lesson 4','lesson:4','#lesson-4']],quiz:['Verb forms: 8 of 10',null,'#verbs']},
{t:'Katakana voiced and combinations',tasks:[['Start the voiced katakana and combinations',RW_('k',...D_,...Y_),'#review'],['Switch on Katakana words','deck:w','#kwords'],['Pass Lesson 5','lesson:5','#lesson-5']],quiz:['Finish a matching game on katakana','matchany:k','#match']},
{t:'Catch-up week',tasks:[['Read Story 1','story:0','#story-0'],['Read Story 2','story:1','#story-1'],['Finish Conversation 1','talk:0','#talk-0'],['Sentence builder: 10 sentences',null,'#build']],test:'u2'},
{t:'Numbers and prices',tasks:[['Pass Lesson 6','lesson:6','#lesson-6'],['Play with the number reader',null,'#numbers']],quiz:['Number quiz: 8 of 10',null,'#numbers']},
{t:'Telling time',tasks:[['Pass Lesson 7','lesson:7','#lesson-7'],['Play with the time reader',null,'#numbers']],quiz:['Time quiz: 8 of 10',null,'#numbers']},
{t:'Days and dates',tasks:[['Pass Lesson 8','lesson:8','#lesson-8'],['Read Story 3','story:2','#story-2'],['Finish Conversation 2','talk:1','#talk-1'],['Finish Conversation 4','talk:3','#talk-3']],quiz:['Lesson 8 quiz: 4 of 5','lesson:8','#lesson-8']},
{t:'Review and exam week',tasks:[['Spell it: 20 words',null,'#spell'],['Play a speed round on hiragana','speed:h:1','#speed'],['Play a speed round on katakana','speed:k:1','#speed']],test:'t1'},
/* ---- Term 2 ---- */
{t:'There is, there are',tasks:[['Pass Lesson 9','lesson:9','#lesson-9'],['Switch on Kanji in Review','deck:j','#kanji'],['Finish Conversation 3','talk:2','#talk-2']],quiz:['Lesson 9 quiz: 4 of 5','lesson:9','#lesson-9']},
{t:'Talking about the past',tasks:[['Pass Lesson 10','lesson:10','#lesson-10'],['Read Story 5','story:4','#story-4']],quiz:['Lesson 10 quiz: 4 of 5','lesson:10','#lesson-10']},
{t:'Invitations',tasks:[['Pass Lesson 11','lesson:11','#lesson-11'],['Finish Conversation 5','talk:4','#talk-4']],quiz:['Sentence builder: 8 of 10',null,'#build']},
{t:'Wanting',tasks:[['Pass Lesson 12','lesson:12','#lesson-12'],['Read Story 4','story:3','#story-3']],test:'u3'},
{t:'The て-form, part 1',tasks:[['Read Lesson 13 and learn the sound-change rules',null,'#lesson-13'],['Verb forms drill',null,'#verbs']],quiz:['Verb forms: 8 of 10',null,'#verbs']},
{t:'The て-form, part 2',tasks:[['Say every Lesson 13 example out loud',null,'#lesson-13'],['Pass Lesson 13','lesson:13','#lesson-13']],quiz:['Lesson 13 quiz: 4 of 5','lesson:13','#lesson-13']},
{t:'Doing it right now',tasks:[['Pass Lesson 14','lesson:14','#lesson-14']],quiz:['Lesson 14 quiz: 4 of 5','lesson:14','#lesson-14']},
{t:'Permission and rules',tasks:[['Pass Lesson 15','lesson:15','#lesson-15']],test:'u4'},
{t:'Kanji push',tasks:[['Write your own trick for 5 kanji','notes:j:5','#kanji'],['Learn 25 kanji','kanji:25','#review']],quiz:['Finish a matching game on kanji','matchany:j','#match']},
{t:'Reading week',tasks:[['Re-read Stories 1–5 with readings off',null,'#stories']],quiz:['Speed round, words: 20 or more','speed:w:20','#speed']},
{t:'Catch-up week',tasks:[['Clear your trouble cards',null,'#drill'],['Retake any Lesson 9–15 quiz below 5 of 5',null,'#lessons']],quiz:['Lessons 9–15 quizzes, 4 of 5 each',null,'#lessons']},
{t:'Review and exam week',tasks:[['Spell it, Verb forms and Listening on words',null,'#practice'],['Learn 50 kanji','kanji:50','#review']],test:'t2'},
/* ---- Term 3 ---- */
{t:'Casual speech, part 1',tasks:[['Read Lesson 16: plain and ない forms',null,'#lesson-16']],quiz:['Verb forms: 8 of 10',null,'#verbs']},
{t:'Casual speech, part 2',tasks:[['Pass Lesson 16','lesson:16','#lesson-16'],['Finish Conversation 6','talk:5','#talk-5']],quiz:['Lesson 16 quiz: 4 of 5','lesson:16','#lesson-16']},
{t:'Casual past and experiences',tasks:[['Pass Lesson 17','lesson:17','#lesson-17']],quiz:['Lesson 17 quiz: 4 of 5','lesson:17','#lesson-17']},
{t:'Likes and skills',tasks:[['Pass Lesson 18','lesson:18','#lesson-18'],['Read Story 6','story:5','#story-5']],test:'u5'},
{t:'Comparing',tasks:[['Pass Lesson 19','lesson:19','#lesson-19']],quiz:['Lesson 19 quiz: 4 of 5','lesson:19','#lesson-19']},
{t:'Because and but',tasks:[['Pass Lesson 20','lesson:20','#lesson-20']],quiz:['Lesson 20 quiz: 4 of 5','lesson:20','#lesson-20']},
{t:'Kanji finish',tasks:[['Get every kanji into your reviews','kanjiseen:105','#review'],['A matching game on kanji every day',null,'#match']],test:'u6'},
{t:'Grammar review A',tasks:[['Retake the quizzes for Lessons 1–10',null,'#lessons'],['Sentence builder every day',null,'#build']],quiz:['Speed round, words: 25 or more','speed:w:25','#speed']},
{t:'Grammar review B',tasks:[['Retake the quizzes for Lessons 11–20',null,'#lessons'],['Verb forms every day',null,'#verbs']],quiz:['Verb forms: 9 of 10',null,'#verbs']},
{t:'Practice test 1',tasks:[['Do the free JLPT N5 sample questions from jlpt.jp',null,null]],quiz:['Score it and write down your weak spots',null,null]},
{t:'Practice test 2',tasks:[['Do a second N5 practice test',null,null],['Trouble cards every day',null,'#drill']],quiz:['Score it again and compare',null,null]},
{t:'Final exam week',tasks:[['Read every story with readings off',null,'#stories'],['Play every conversation',null,'#talks']],test:'fin'}
];
const COURSE_TESTS={
u1:{name:'Unit test 1',items:[['Word reading: read 20 hiragana words aloud, then check','16 of 20'],['Speed round, hiragana','20 or more']]},
u2:{name:'Unit test 2',items:[['Retake the Lesson 1–5 quizzes','4 of 5 each'],['Matching game, katakana','under 40 s']]},
t1:{name:'Term 1 exam',exam:1,items:[['Speed round, hiragana','25 or more'],['Speed round, katakana','25 or more'],['Number quiz and time quiz, 10 questions each','8 of 10 each'],['Lesson 6–8 quizzes','4 of 5 each']]},
u3:{name:'Unit test 3',items:[['Lesson 9–12 quizzes','4 of 5 each'],['Sentence builder, 10 sentences','8 of 10']]},
u4:{name:'Unit test 4',items:[['Verb forms, 20 questions','16 of 20'],['Lesson 13–15 quizzes','4 of 5 each']]},
t2:{name:'Term 2 exam',exam:1,items:[['Spell it, 20 words','16 of 20'],['Listening on words, 10 questions','8 of 10'],['Read Story 5 aloud with readings off, then check each line','5 of 6 lines']]},
u5:{name:'Unit test 5',items:[['Lesson 16–18 quizzes','4 of 5 each'],['Conversation 6 with no wrong picks','no wrong picks']]},
u6:{name:'Unit test 6',items:[['Matching game on kanji, three rounds','each under 45 s'],['Speed round, kanji','20 or more']]},
fin:{name:'Final exam',exam:1,items:[['All 20 lesson quizzes','4 of 5 each'],['A full JLPT N5 practice test','80% or more']]}
};
const TERMS=[{n:1,name:'Reading and first sentences',from:1,to:12},{n:2,name:'Everyday grammar and first kanji',from:13,to:24},{n:3,name:'Casual speech and putting it together',from:25,to:36}];
