/* Japanese 1 course plan: 18 weeks in 3 terms of 6 weeks. Every task is a mission the app tracks.
   task = [text, check]. Checks (results count from the week you do them in):
   rows:<h|k>:<row+row>  started those kana rows in Review   trace:<h|k>:<rows>  traced every character
   lesson:<n> passed     quiz:<a>-<b>:<min> each quiz in range scored min+ this week   heard:<n> played every example
   story:<i> / talk:<i> finished     storyoff:<a>-<b> finished this week with readings off   talkclean:<i> no wrong picks this week
   talkall  every conversation     deck:<key> deck switched on     listen:<type>:<n> a 10-question listening round scored n+
   verbs:<n> a 10-question verb round scored n+   numq:<n> / timeq:<n> a 10-question number / time round scored n+
   speed:<type>:<n> speed round score    match:<type> a finished matching game   count:<reading|build|spell|drill|verbs>:<n> right answers this week
   notes:j:<n>  kanji:<n> learned  kanjiseen:<n> started   test:<key> passed an in-app test   manual  you tick it */
const RW_=(s,...r)=>s+':'+r.join('+');
const B_=(a,b)=>Array.from({length:b-a+1},(x,i)=>'basic'+(a+i));
const D_=['daku0','daku1','daku2','daku3','daku4'],Y_=Array.from({length:11},(x,i)=>'yoon'+i);
const COURSE=[
/* ---- Term 1: weeks 1-6 ---- */
{t:'Hiragana あ–ほ',tasks:[['Start rows あ to は in Review','rows:'+RW_('h',...B_(0,5))],['Trace all 30 characters on the tracing pad','trace:'+RW_('h',...B_(0,5))],['Read 15 words in Word reading','count:reading:15'],['Pass Lesson 1','lesson:1']],quiz:['Listening round, hiragana: 8 of 10','listen:h:8']},
{t:'Hiragana ま–ん, voiced sounds, combinations',tasks:[['Start rows ま to ん in Review','rows:'+RW_('h',...B_(6,10))],['Trace rows ま to ん','trace:'+RW_('h',...B_(6,10))],['Start the voiced hiragana ゛ ゜','rows:'+RW_('h',...D_)],['Start the combinations (きゃ, しゅ…)','rows:'+RW_('h',...Y_)],['Pass Lesson 2','lesson:2']],test:'u1'},
{t:'Katakana ア–ホ',tasks:[['Switch on Katakana in Review','deck:k'],['Start rows ア to ハ','rows:'+RW_('k',...B_(0,5))],['Trace all 30 characters','trace:'+RW_('k',...B_(0,5))],['Pass Lesson 3','lesson:3'],['Pass Lesson 4','lesson:4']],quiz:['Verb forms round: 8 of 10','verbs:8']},
{t:'Katakana マ–ン, voiced and combinations',tasks:[['Start rows マ to ン','rows:'+RW_('k',...B_(6,10))],['Start the voiced katakana and combinations','rows:'+RW_('k',...D_,...Y_)],['Switch on Katakana words','deck:w'],['Pass Lesson 5','lesson:5'],['Read Story 1','story:0'],['Finish Conversation 1','talk:0']],test:'u2'},
{t:'Numbers, prices and time',tasks:[['Pass Lesson 6','lesson:6'],['Pass Lesson 7','lesson:7'],['Time quiz round: 8 of 10','timeq:8'],['Get 8 sentences right in Sentence builder','count:build:8']],quiz:['Number quiz round: 8 of 10','numq:8']},
{t:'Days, dates and Term 1 exam',tasks:[['Pass Lesson 8','lesson:8'],['Read Story 2','story:1'],['Read Story 3','story:2'],['Finish Conversation 2','talk:1'],['Finish Conversation 4','talk:3'],['Speed round, hiragana: 20 or more','speed:h:20'],['Speed round, katakana: 20 or more','speed:k:20']],test:'t1'},
/* ---- Term 2: weeks 7-12 ---- */
{t:'There is, and the past',tasks:[['Pass Lesson 9','lesson:9'],['Pass Lesson 10','lesson:10'],['Switch on Kanji in Review','deck:j'],['Finish Conversation 3','talk:2'],['Read Story 5','story:4']],quiz:['Lesson 10 quiz: 5 of 5','quiz:10-10:5']},
{t:'Invitations and wanting',tasks:[['Pass Lesson 11','lesson:11'],['Pass Lesson 12','lesson:12'],['Finish Conversation 5','talk:4'],['Read Story 4','story:3']],test:'u3'},
{t:'The て-form',tasks:[['Hear every example in Lesson 13','heard:13'],['Pass Lesson 13','lesson:13'],['Get 15 verb forms right','count:verbs:15']],quiz:['Verb forms round: 8 of 10','verbs:8']},
{t:'Doing it now, permission and rules',tasks:[['Pass Lesson 14','lesson:14'],['Pass Lesson 15','lesson:15'],['Hear every example in Lesson 14','heard:14']],test:'u4'},
{t:'Kanji and reading',tasks:[['Learn 25 kanji','kanji:25'],['Write your own memory trick for 5 kanji','notes:j:5'],['Re-read Stories 1–5 with readings off','storyoff:0-4'],['Finish a matching game on kanji','match:j']],quiz:['Speed round, words: 20 or more','speed:w:20']},
{t:'Review and Term 2 exam',tasks:[['Retake the Lesson 9–15 quizzes, 4 of 5 each','quiz:9-15:4'],['Get 20 trouble cards right in drills','count:drill:20'],['Spell 15 words right in Spell it','count:spell:15'],['Listening round, words: 8 of 10','listen:w:8']],test:'t2'},
/* ---- Term 3: weeks 13-18 ---- */
{t:'Casual speech',tasks:[['Hear every example in Lesson 16','heard:16'],['Pass Lesson 16','lesson:16'],['Finish Conversation 6','talk:5']],quiz:['Verb forms round: 8 of 10','verbs:8']},
{t:'Experiences, likes and skills',tasks:[['Pass Lesson 17','lesson:17'],['Pass Lesson 18','lesson:18'],['Read Story 6','story:5']],test:'u5'},
{t:'Comparing, because and but',tasks:[['Pass Lesson 19','lesson:19'],['Pass Lesson 20','lesson:20'],['Learn 50 kanji','kanji:50']],quiz:['Conversation 6 with no wrong picks','talkclean:5']},
{t:'Kanji finish and grammar review',tasks:[['Start every kanji in Review','kanjiseen:105'],['Retake the Lesson 1–20 quizzes, 4 of 5 each','quiz:1-20:4'],['Get 20 verb forms right','count:verbs:20']],test:'u6'},
{t:'Mock exam week',tasks:[['Get 20 trouble cards right in drills','count:drill:20'],['Re-read every story with readings off','storyoff:0-5'],['Play every conversation','talkall']],quiz:['JLPT-style mock exam: 80 points or more','mock:80']},
{t:'Final exam week',tasks:[['Listening round, words: 9 of 10','listen:w:9'],['JLPT-style mock exam: pass every section','mockpass']],test:'fin'}
];
/* test sections: [kind, range/type, questions]
   kana (h|k|hk: type the romaji) · listen (h|k|w|j: hear it, pick it) · vocab [a,b] (word → meaning) · kwords (katakana word → meaning)
   grammar [a,b] (lesson-quiz style questions) · build [a,b] (put the sentence in order) · verbs [a,b] (forms taught in lessons a–b)
   num (numbers and times) · kanji (kanji → meaning) · kanjiread (kanji word → reading) · story [a,b] (line → meaning) */
const COURSE_TESTS={
u1:{name:'Unit test 1',pass:80,parts:[['kana','h',12],['listen','h',6],['vocab',[1,2],6],['grammar',[1,2],4]]},
u2:{name:'Unit test 2',pass:80,parts:[['kana','k',10],['listen','k',4],['vocab',[1,5],6],['grammar',[1,5],6],['build',[1,5],3]]},
t1:{name:'Term 1 exam',exam:1,pass:80,parts:[['kana','hk',10],['kwords',null,3],['vocab',[1,8],8],['grammar',[1,8],8],['listen','w',4],['num',null,4],['build',[1,8],3]]},
u3:{name:'Unit test 3',pass:80,parts:[['vocab',[9,12],6],['grammar',[9,12],8],['build',[9,12],4],['listen','w',4],['kanji',null,4]]},
u4:{name:'Unit test 4',pass:80,parts:[['verbs',[4,13],8],['grammar',[13,15],6],['vocab',[13,15],6],['build',[13,15],3]]},
t2:{name:'Term 2 exam',exam:1,pass:80,parts:[['vocab',[9,15],8],['grammar',[9,15],8],['verbs',[4,15],6],['kanji',null,8],['listen','w',4],['build',[9,15],4],['story',[0,4],3]]},
u5:{name:'Unit test 5',pass:80,parts:[['grammar',[16,18],8],['verbs',[16,17],6],['vocab',[16,18],6],['build',[16,18],3]]},
u6:{name:'Unit test 6',pass:80,parts:[['kanji',null,10],['kanjiread',null,8],['listen','j',4]]},
p1:{name:'Practice exam 1',pass:70,parts:[['grammar',[1,20],12],['vocab',[1,20],10],['kanji',null,8],['verbs',[4,20],6],['listen','w',4],['build',[1,20],4],['num',null,3],['story',[0,5],3]]},
p2:{name:'Practice exam 2',pass:80,parts:[['grammar',[1,20],12],['vocab',[1,20],10],['kanji',null,8],['verbs',[4,20],6],['listen','w',4],['build',[1,20],4],['num',null,3],['story',[0,5],3]]},
fin:{name:'Final exam',exam:1,pass:80,parts:[['grammar',[1,20],12],['vocab',[1,20],10],['kanji',null,10],['kanjiread',null,4],['verbs',[4,20],6],['listen','w',4],['build',[1,20],4],['num',null,4],['story',[0,5],4]]}
};
const TERMS=[{n:1,name:'Reading and first sentences',from:1,to:6},{n:2,name:'Everyday grammar and first kanji',from:7,to:12},{n:3,name:'Casual speech and putting it together',from:13,to:18}];
const SECTION_NAMES={kana:'Reading kana',listen:'Listening',vocab:'Vocabulary',kwords:'Katakana words',grammar:'Grammar',build:'Sentence order',verbs:'Verb forms',num:'Numbers and time',kanji:'Kanji meanings',kanjiread:'Kanji readings',story:'Reading comprehension'};
