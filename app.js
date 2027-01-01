/* Alforsan v2.6 — offline-first, no login, data on device only */
'use strict';
var MUSCLES = ['صدر','ظهر','أرجل','كتف','بايسبس','ترايسبس','بطن','سمانة'];
var EX = [
 ['بنش برس','Bench Press','صدر'],['بنش مائل','Incline Bench Press','صدر'],['بنش دمبل','Dumbbell Bench Press','صدر'],
 ['بنش دمبل مائل','Incline Dumbbell Press','صدر'],['تفتيح دمبل','Dumbbell Fly','صدر'],['كيبل كروس','Cable Fly','صدر'],
 ['متوازي صدر','Chest Dips','صدر'],['ضغط أرضي','Push-Up','صدر'],['بيك ديك','Pec Deck','صدر'],['بنش سفلي','Decline Bench Press','صدر'],
 ['ديدليفت','Deadlift','ظهر'],['سحب علوي','Lat Pulldown','ظهر'],['تجديف بار','Barbell Row','ظهر'],
 ['تجديف دمبل','Dumbbell Row','ظهر'],['سحب أرضي','Seated Cable Row','ظهر'],['عقلة','Pull-Up','ظهر'],
 ['تي بار','T-Bar Row','ظهر'],['سحب قبضة ضيقة','Close-Grip Pulldown','ظهر'],['رفعة رومانية','Romanian Deadlift','ظهر'],
 ['فيس بول','Face Pull','ظهر'],['هايبر إكستنشن','Hyperextension','ظهر'],
 ['سكوات','Squat','أرجل'],['ليج برس','Leg Press','أرجل'],['تمديد أرجل','Leg Extension','أرجل'],
 ['ثني أرجل','Leg Curl','أرجل'],['لانجز','Lunges','أرجل'],['هاك سكوات','Hack Squat','أرجل'],
 ['هيب ثرست','Hip Thrust','أرجل'],['سكوات أمامي','Front Squat','أرجل'],['بلغاريان سبليت','Bulgarian Split Squat','أرجل'],
 ['رفعة سومو','Sumo Deadlift','أرجل'],['أبدكتور','Hip Abductor','أرجل'],
 ['ضغط كتف بار','Overhead Press','كتف'],['ضغط كتف دمبل','Dumbbell Shoulder Press','كتف'],
 ['رفرفة جانبية','Lateral Raise','كتف'],['رفرفة أمامية','Front Raise','كتف'],['رفرفة خلفية','Rear Delt Fly','كتف'],
 ['أبرايت رو','Upright Row','كتف'],['شراجز','Shrugs','كتف'],['أرنولد برس','Arnold Press','كتف'],
 ['كيرل بار','Barbell Curl','بايسبس'],['كيرل دمبل','Dumbbell Curl','بايسبس'],['هامر كيرل','Hammer Curl','بايسبس'],
 ['كيرل كيبل','Cable Curl','بايسبس'],['بريتشر كيرل','Preacher Curl','بايسبس'],['كيرل مائل','Incline Curl','بايسبس'],
 ['كونسنتريشن كيرل','Concentration Curl','بايسبس'],
 ['دفع كيبل','Triceps Pushdown','ترايسبس'],['سكال كراشر','Skull Crusher','ترايسبس'],['متوازي ترايسبس','Triceps Dips','ترايسبس'],
 ['تمديد فوق الرأس','Overhead Extension','ترايسبس'],['كيك باك','Kickback','ترايسبس'],['بنش قبضة ضيقة','Close-Grip Bench','ترايسبس'],
 ['كرانش','Crunch','بطن'],['رفع أرجل معلق','Hanging Leg Raise','بطن'],['بلانك','Plank','بطن'],
 ['كيبل كرانش','Cable Crunch','بطن'],['روسيان تويست','Russian Twist','بطن'],['عجلة البطن','Ab Wheel','بطن'],
 ['سمانة واقف','Standing Calf Raise','سمانة'],['سمانة جالس','Seated Calf Raise','سمانة'],['سمانة ليج برس','Leg Press Calf Raise','سمانة']
].map(function(e,i){return {id:'ex'+i, ar:e[0], en:e[1], muscle:e[2]};});
var GUIDES={"Bench Press": {"target": "الصدر والترايسبس والكتف الأمامي", "steps": "استلقِ وثبّت قدميك، امسك البار بعرض أوسع قليلاً من الكتفين، أنزله بتحكم إلى منتصف الصدر ثم ادفع للأعلى حتى استقامة الذراعين تقريباً.", "mistakes": "رفع الورك عن المقعد، إنزال البار بسرعة، وفتح المرفقين بزاوية قائمة."}, "Incline Bench Press": {"target": "الصدر العلوي", "steps": "اضبط المقعد على ميل 30 درجة، أنزل البار إلى أعلى الصدر وادفع للأعلى بخط مستقيم.", "mistakes": "ميل مفرط يحوّل التمرين للكتف، وارتداد البار عن الصدر."}, "Dumbbell Bench Press": {"target": "الصدر", "steps": "ابدأ بالدمبلين فوق الصدر، أنزلهما بجانب الصدر حتى شدّ خفيف ثم ادفع واجمعهما في الأعلى.", "mistakes": "تصادم الدمبلين في الأعلى، ونزول أعمق من راحة الكتف."}, "Incline Dumbbell Press": {"target": "الصدر العلوي", "steps": "على مقعد مائل 30 درجة ادفع الدمبلين من جانب الصدر العلوي للأعلى مع ثبات المعصم.", "mistakes": "دفع الدمبلين للأمام بدل الأعلى، وتقويس الظهر بشدة."}, "Dumbbell Fly": {"target": "الصدر", "steps": "بذراعين شبه مستقيمتين افتح الدمبلين جانبياً حتى شدّ الصدر ثم اجمعهما فوق الصدر كأنك تحتضن شجرة.", "mistakes": "ثني المرفقين كثيراً فيتحول لدفع، والنزول المفرط."}, "Cable Fly": {"target": "الصدر", "steps": "قف بين البكرتين واجمع المقبضين أمام الصدر بحركة قوسية مع ثني خفيف ثابت بالمرفق.", "mistakes": "استخدام وزن ثقيل يجرّ الجسم، وتقديم كتف على الآخر."}, "Chest Dips": {"target": "الصدر السفلي والترايسبس", "steps": "على المتوازي مِل بجذعك للأمام قليلاً، انزل حتى توازي العضد مع الأرض ثم ادفع للأعلى.", "mistakes": "النزول العميق المؤلم للكتف، والتأرجح."}, "Push-Up": {"target": "الصدر والترايسبس", "steps": "جسم مستقيم من الرأس للكعب، انزل حتى يقترب الصدر من الأرض ثم ادفع.", "mistakes": "هبوط الورك أو رفعه، ونصف مدى حركة."}, "Pec Deck": {"target": "الصدر", "steps": "اجلس وظهرك مسنود، اجمع الذراعين أمام الصدر واضغط ثانية ثم عد ببطء.", "mistakes": "فتح الذراعين خلف مستوى الجسم، وسرعة بلا تحكم."}, "Decline Bench Press": {"target": "الصدر السفلي", "steps": "على مقعد منحدر أنزل البار إلى أسفل الصدر وادفع للأعلى، وثبّت ساقيك جيداً.", "mistakes": "فكّ تثبيت الساقين، وإنزال البار نحو الرقبة."}, "Deadlift": {"target": "الظهر والسلسلة الخلفية", "steps": "البار فوق منتصف القدم، ظهر مستقيم وصدر مرفوع، ادفع الأرض بقدميك ومدّ الورك والركب معاً حتى الوقوف.", "mistakes": "تقويس أسفل الظهر، وبعد البار عن الساقين."}, "Lat Pulldown": {"target": "الظهر العريض", "steps": "امسك البار واسعاً واسحبه إلى أعلى الصدر مع ضم لوحي الكتف، ثم عد ببطء.", "mistakes": "السحب خلف الرقبة، والميلان المفرط للخلف."}, "Barbell Row": {"target": "منتصف الظهر", "steps": "مِل بالجذع 45 درجة بظهر مستقيم، اسحب البار إلى أسفل البطن واضغط لوحي الكتف.", "mistakes": "استقامة الجذع أثناء السحب، واستخدام دفع الورك."}, "Dumbbell Row": {"target": "الظهر", "steps": "اسند ركبة ويداً على مقعد، اسحب الدمبل إلى جانب الورك مع ثبات الجذع.", "mistakes": "تدوير الجذع لرفع الوزن، والسحب نحو الصدر."}, "Seated Cable Row": {"target": "منتصف الظهر", "steps": "اجلس مستقيماً واسحب المقبض إلى البطن وضم لوحي الكتف، ثم مدّ ذراعيك ببطء.", "mistakes": "التأرجح بالجذع، وتقويس الظهر عند العودة."}, "Pull-Up": {"target": "الظهر العريض والبايسبس", "steps": "تعلّق بقبضة واسعة واسحب حتى يتجاوز ذقنك البار ثم انزل بتحكم كامل.", "mistakes": "التأرجح، وعدم مدّ الذراعين في الأسفل."}, "T-Bar Row": {"target": "منتصف الظهر", "steps": "مِل بظهر مستقيم واسحب المقبض إلى الصدر السفلي مع ضغط لوحي الكتف.", "mistakes": "تقويس الظهر، ورفع الوزن بدفع الساقين."}, "Close-Grip Pulldown": {"target": "الظهر والبايسبس", "steps": "بقبضة ضيقة اسحب المقبض إلى أعلى الصدر والمرفقان بجانب الجسم.", "mistakes": "الميلان الشديد، وسحب المقبض إلى البطن."}, "Romanian Deadlift": {"target": "أوتار الركبة والأرداف", "steps": "بساقين شبه مستقيمتين ادفع الورك للخلف وأنزل البار ملاصقاً للساقين حتى شدّ الخلفية ثم مدّ الورك.", "mistakes": "ثني الركب كثيراً فيتحول لسكوات، وتقويس الظهر."}, "Face Pull": {"target": "الكتف الخلفي وأعلى الظهر", "steps": "اسحب الحبل نحو وجهك وافتح يديك جانبياً مع دوران خارجي للكتف.", "mistakes": "وزن ثقيل يجرّ الجذع، وسحب الحبل للرقبة."}, "Hyperextension": {"target": "أسفل الظهر والأرداف", "steps": "على الجهاز انحنِ من الورك ثم اصعد حتى استقامة الجسم دون فرط تمديد.", "mistakes": "الصعود الزائد وتقويس الظهر، والسرعة."}, "Squat": {"target": "الفخذ الأمامي والأرداف", "steps": "البار على أعلى الظهر، انزل بالورك للخلف والأسفل والركب باتجاه أصابع القدم حتى توازي الفخذ، ثم اصعد.", "mistakes": "دخول الركب للداخل، ورفع الكعبين، وتقويس الظهر."}, "Leg Press": {"target": "الفخذ والأرداف", "steps": "ضع قدميك بعرض الكتف على المنصة، انزل حتى زاوية قائمة تقريباً ثم ادفع دون قفل الركب.", "mistakes": "قفل الركب بعنف، ورفع أسفل الظهر عن المقعد."}, "Leg Extension": {"target": "الفخذ الأمامي", "steps": "اجلس ومدّ ساقيك حتى الاستقامة واضغط ثانية ثم انزل ببطء.", "mistakes": "ركل الوزن بسرعة، ورفع الورك عن المقعد."}, "Leg Curl": {"target": "أوتار الركبة", "steps": "اثنِ ساقيك نحو الأرداف بتحكم واضغط، ثم عد ببطء دون إسقاط الوزن.", "mistakes": "رفع الورك، واستخدام الزخم."}, "Lunges": {"target": "الفخذ والأرداف", "steps": "اخطُ للأمام وانزل حتى تقترب الركبة الخلفية من الأرض ثم ادفع بالقدم الأمامية للعودة.", "mistakes": "ركبة تتجاوز الأصابع بكثير، وجذع مائل بشدة."}, "Hack Squat": {"target": "الفخذ الأمامي", "steps": "ظهرك على المسند، انزل بتحكم حتى توازي الفخذ ثم ادفع بالكعبين.", "mistakes": "قفل الركب، والنزول أعمق من راحة الركبة."}, "Hip Thrust": {"target": "الأرداف", "steps": "ظهرك العلوي على مقعد والبار على الورك، ادفع الورك للأعلى واضغط الأرداف ثانية.", "mistakes": "فرط تقويس أسفل الظهر، ودفع بأصابع القدم."}, "Front Squat": {"target": "الفخذ الأمامي", "steps": "البار على مقدمة الكتفين والمرفقان عاليان، انزل بجذع مستقيم ثم اصعد.", "mistakes": "هبوط المرفقين، وميل الجذع للأمام."}, "Bulgarian Split Squat": {"target": "الفخذ والأرداف", "steps": "قدم خلفية على مقعد، انزل بالساق الأمامية حتى التوازي ثم اصعد بثبات.", "mistakes": "فقدان التوازن لضيق الوقفة، ودفع بالقدم الخلفية."}, "Sumo Deadlift": {"target": "الأرداف والفخذ الداخلي", "steps": "وقفة واسعة وأصابع للخارج، امسك البار داخل الركب وادفع الأرض ومدّ الورك.", "mistakes": "دخول الركب للداخل، وتقويس الظهر."}, "Hip Abductor": {"target": "الأرداف الجانبية", "steps": "اجلس وافتح ساقيك ضد المقاومة بتحكم واضغط، ثم عد ببطء.", "mistakes": "الميلان بالجذع، وفتح سريع بلا تحكم."}, "Overhead Press": {"target": "الكتف", "steps": "البار عند الترقوة، ادفعه للأعلى حتى استقامة الذراعين مع شدّ البطن والأرداف.", "mistakes": "تقويس أسفل الظهر، ودفع البار للأمام."}, "Dumbbell Shoulder Press": {"target": "الكتف", "steps": "ادفع الدمبلين من جانب الرأس للأعلى دون تصادمهما، وانزل حتى مستوى الأذن.", "mistakes": "النزول العميق المؤلم، وتقويس الظهر."}, "Lateral Raise": {"target": "الكتف الجانبي", "steps": "ارفع الدمبلين جانبياً حتى مستوى الكتف والمرفق أعلى قليلاً من المعصم، ثم انزل ببطء.", "mistakes": "التأرجح بالجسم، ورفع الوزن فوق الكتف."}, "Front Raise": {"target": "الكتف الأمامي", "steps": "ارفع الدمبل أو القرص أمامك حتى مستوى الكتف بذراع شبه مستقيمة.", "mistakes": "التأرجح، ورفع أعلى من مستوى الكتف."}, "Rear Delt Fly": {"target": "الكتف الخلفي", "steps": "مِل للأمام وافتح الدمبلين جانبياً مع ضغط لوحي الكتف.", "mistakes": "ثني المرفقين كثيراً، واستخدام الزخم."}, "Upright Row": {"target": "الكتف والترابيس", "steps": "اسحب البار ملاصقاً للجسم حتى أسفل الصدر والمرفقان أعلى من المعصمين.", "mistakes": "السحب حتى الذقن، وقبضة ضيقة جداً."}, "Shrugs": {"target": "الترابيس", "steps": "امسك وزناً ثقيلاً وارفع كتفيك نحو أذنيك واضغط ثانية ثم انزل.", "mistakes": "تدوير الكتفين، وثني المرفقين."}, "Arnold Press": {"target": "الكتف بالكامل", "steps": "ابدأ بالدمبلين أمام الوجه وراحتا اليد نحوك، وادفع مع التدوير حتى تواجه الراحتان للأمام في الأعلى.", "mistakes": "تدوير سريع بلا تحكم، وتقويس الظهر."}, "Barbell Curl": {"target": "البايسبس", "steps": "امسك البار بعرض الكتف واثنِ المرفقين دون تحريك العضد، ثم انزل ببطء.", "mistakes": "التأرجح بالظهر، وتقديم المرفقين للأمام."}, "Dumbbell Curl": {"target": "البايسبس", "steps": "اثنِ الدمبلين مع تدوير المعصم للأعلى في النهاية، والمرفقان ثابتان بجانب الجسم.", "mistakes": "رفع الكتفين، وإسقاط الوزن عند النزول."}, "Hammer Curl": {"target": "البايسبس والساعد", "steps": "قبضة محايدة كالمطرقة، اثنِ المرفق حتى الكتف ثم انزل بتحكم.", "mistakes": "التأرجح، وتحريك العضد."}, "Cable Curl": {"target": "البايسبس", "steps": "واجه البكرة السفلية واثنِ المرفقين مع ثبات العضد وشدّ مستمر.", "mistakes": "الابتعاد عن الجهاز، واستخدام دفع الجسم."}, "Preacher Curl": {"target": "البايسبس", "steps": "العضد مسنود على الوسادة، اثنِ حتى الأعلى وانزل حتى شبه الاستقامة دون إراحة.", "mistakes": "مدّ الذراع بعنف في الأسفل، ورفع الكتف."}, "Incline Curl": {"target": "البايسبس", "steps": "على مقعد مائل والذراعان متدليتان خلف الجسم، اثنِ الدمبلين بتحكم.", "mistakes": "تقديم المرفقين، والتأرجح."}, "Concentration Curl": {"target": "البايسبس", "steps": "المرفق مسنود على الفخذ الداخلي، اثنِ الدمبل ببطء واضغط في الأعلى.", "mistakes": "مساعدة الجسم، وسرعة بلا ضغط."}, "Triceps Pushdown": {"target": "الترايسبس", "steps": "المرفقان ملاصقان للجسم، ادفع الحبل أو البار للأسفل حتى الاستقامة ثم عد ببطء.", "mistakes": "تحريك العضد، والميلان فوق الوزن."}, "Skull Crusher": {"target": "الترايسبس", "steps": "مستلقياً أنزل البار نحو الجبهة بثني المرفقين فقط ثم مدّ الذراعين.", "mistakes": "فتح المرفقين جانبياً، وإنزال البار بسرعة."}, "Triceps Dips": {"target": "الترايسبس", "steps": "جذع مستقيم على المتوازي، انزل حتى زاوية قائمة بالمرفق ثم ادفع.", "mistakes": "الميلان الشديد فيتحول لصدر، والنزول العميق."}, "Overhead Extension": {"target": "الترايسبس", "steps": "امسك دمبلاً فوق الرأس وأنزله خلفها بثني المرفقين ثم مدّ للأعلى.", "mistakes": "فتح المرفقين، وتقويس الظهر."}, "Kickback": {"target": "الترايسبس", "steps": "مِل للأمام والعضد موازٍ للأرض، مدّ الساعد للخلف حتى الاستقامة واضغط.", "mistakes": "إسقاط العضد، والتأرجح."}, "Close-Grip Bench": {"target": "الترايسبس والصدر", "steps": "قبضة بعرض الكتف على البار، أنزله إلى أسفل الصدر والمرفقان قريبان من الجسم ثم ادفع.", "mistakes": "قبضة ضيقة جداً تؤلم المعصم، وفتح المرفقين."}, "Crunch": {"target": "البطن", "steps": "مستلقياً وركبتاك مثنيتان، ارفع كتفيك عن الأرض بضم البطن ثم انزل ببطء.", "mistakes": "شدّ الرقبة باليدين، والجلوس الكامل."}, "Hanging Leg Raise": {"target": "البطن السفلي", "steps": "تعلّق وارفع ساقيك حتى التوازي بتحكم دون تأرجح، ثم انزل ببطء.", "mistakes": "التأرجح، ورفع الساقين بدفع الورك."}, "Plank": {"target": "البطن والجذع", "steps": "على الساعدين وأصابع القدم، جسم مستقيم وبطن مشدود طوال الوقت.", "mistakes": "هبوط الورك أو رفعه، وحبس النفس."}, "Cable Crunch": {"target": "البطن", "steps": "راكعاً أمام البكرة، اضمم جذعك نحو ركبتيك بضم البطن لا بسحب الذراعين.", "mistakes": "السحب بالذراعين، وحركة من الورك فقط."}, "Russian Twist": {"target": "البطن الجانبي", "steps": "جالساً مائلاً قليلاً، أدر جذعك يميناً ويساراً مع ثبات الورك.", "mistakes": "تدوير الذراعين فقط، وسرعة بلا تحكم."}, "Ab Wheel": {"target": "البطن والجذع", "steps": "من الركب تدحرج للأمام ببطء وجسمك مستقيم، ثم عد بشدّ البطن.", "mistakes": "تقويس أسفل الظهر، والتقدم أبعد من القدرة."}, "Standing Calf Raise": {"target": "السمانة", "steps": "قف على حافة واصعد على أطراف الأصابع لأعلى مدى واضغط، ثم انزل حتى الشدّ.", "mistakes": "الارتداد السريع، ونصف مدى حركة."}, "Seated Calf Raise": {"target": "السمانة العميقة", "steps": "جالساً والركب مثنية، اصعد بالكعبين لأعلى مدى واضغط ثانية.", "mistakes": "سرعة بلا ضغط، ومدى قصير."}, "Leg Press Calf Raise": {"target": "السمانة", "steps": "على الليج برس ادفع المنصة بأطراف الأصابع فقط وركبتاك شبه مستقيمتين.", "mistakes": "ثني الركب، وفكّ أمان الجهاز."}};
function exByAr(name){ return EX.filter(function(e){return e.ar===name;})[0]; }
function day(name, names){ return {name:name, exercises:names.map(function(n){return exByAr(n).id;})}; }
var TEMPLATES = [
 {id:'ppl', name:'Push / Pull / Legs', desc:'دفع، سحب، أرجل — تُدرَّب كل عضلة مرتين في الأسبوع', days:[
   day('Push — دفع',['بنش برس','بنش دمبل مائل','كيبل كروس','ضغط كتف دمبل','رفرفة جانبية','دفع كيبل','تمديد فوق الرأس']),
   day('Pull — سحب',['ديدليفت','عقلة','تجديف بار','سحب أرضي','فيس بول','كيرل بار','هامر كيرل']),
   day('Legs — أرجل',['سكوات','ليج برس','رفعة رومانية','تمديد أرجل','ثني أرجل','سمانة واقف'])]},
 {id:'bro', name:'Bro Split', desc:'عضلة واحدة كل يوم بتركيز عالٍ', days:[
   day('صدر',['بنش برس','بنش مائل','تفتيح دمبل','كيبل كروس','متوازي صدر']),
   day('ظهر',['ديدليفت','سحب علوي','تجديف بار','سحب أرضي','تي بار']),
   day('أرجل',['سكوات','ليج برس','تمديد أرجل','ثني أرجل','سمانة واقف']),
   day('كتف',['ضغط كتف بار','رفرفة جانبية','رفرفة أمامية','رفرفة خلفية','شراجز']),
   day('ذراعين',['كيرل بار','هامر كيرل','بريتشر كيرل','دفع كيبل','سكال كراشر'])]},
 {id:'ul', name:'Upper / Lower', desc:'علوي وسفلي بالتناوب — 4 أيام', days:[
   day('Upper — علوي',['بنش برس','تجديف بار','ضغط كتف دمبل','سحب علوي','رفرفة جانبية','كيرل دمبل','دفع كيبل']),
   day('Lower — سفلي',['سكوات','رفعة رومانية','ليج برس','ثني أرجل','سمانة واقف'])]},
 {id:'fb', name:'Full Body', desc:'الجسم بالكامل — 3 أيام', days:[
   day('جسم كامل A',['سكوات','بنش برس','تجديف بار','ضغط كتف دمبل','كيرل بار']),
   day('جسم كامل B',['ديدليفت','بنش دمبل مائل','سحب علوي','لانجز','دفع كيبل']),
   day('جسم كامل C',['ليج برس','ضغط كتف بار','عقلة','هيب ثرست','هامر كيرل'])]},
 {id:'arnold', name:'Arnold Split', desc:'صدر وظهر، كتف وذراعين، أرجل', days:[
   day('صدر وظهر',['بنش برس','تجديف بار','بنش مائل','سحب علوي','كيبل كروس','سحب أرضي']),
   day('كتف وذراعين',['ضغط كتف بار','رفرفة جانبية','كيرل بار','سكال كراشر','هامر كيرل','دفع كيبل']),
   day('أرجل',['سكوات','ليج برس','ثني أرجل','تمديد أرجل','سمانة جالس'])]},
 {id:'ap', name:'Anterior / Posterior', desc:'يوم أمامي ويوم خلفي', days:[
   day('Anterior — أمامي',['بنش برس','ضغط كتف دمبل','سكوات','تمديد أرجل','كيرل بار','كرانش']),
   day('Posterior — خلفي',['ديدليفت','تجديف بار','ثني أرجل','هيب ثرست','رفرفة خلفية','سمانة واقف'])]}
];
var KEY='alfursan-v1';
var state={customExercises:[],programs:[],activeProgramId:null,sessions:[],bodyWeights:[],phases:[],activePhaseId:null,fitness:{gender:null,level:'beginner',timerEnabled:true,sessions:[],challenges:[]},settings:{restEnabled:true,restSeconds:90,reminders:{enabled:false,days:[],time:'17:00',lastNotified:''}}};
try{ var raw=localStorage.getItem(KEY); if(raw){var parsed=JSON.parse(raw);state=Object.assign(state,parsed);
  state.settings=Object.assign({restEnabled:true,restSeconds:90,reminders:{enabled:false,days:[],time:'17:00',lastNotified:''}},parsed.settings||{});
  state.settings.reminders=Object.assign({enabled:false,days:[],time:'17:00',lastNotified:''},(parsed.settings||{}).reminders||{});
  state.fitness=normalizeFitness(parsed.fitness);}}catch(e){}
function save(){ try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){toast('تخزين الجهاز ممتلئ');} }
function $(id){return document.getElementById(id);}
function el(tag,cls,text){var n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n;}
function toast(msg){var t=$('toast');t.textContent=msg;t.classList.add('show');setTimeout(function(){t.classList.remove('show');},2600);}
/* ---------- install button: hide forever once installed ---------- */
var INSTALL_KEY='alfursan-installed';
var appInstalled=false;
try{ appInstalled=localStorage.getItem(INSTALL_KEY)==='1'; }catch(e){}
function isStandaloneApp(){
  try{ return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone===true; }
  catch(e){ return window.navigator.standalone===true; }
}
function markAppInstalled(){
  appInstalled=true;
  try{ localStorage.setItem(INSTALL_KEY,'1'); }catch(e){}
  window.deferredInstall=null;
  var b=document.getElementById('install-btn');
  if(b&&b.parentNode)b.parentNode.removeChild(b);
}
function installButtonVisible(){ return !appInstalled && !isStandaloneApp(); }
function checkInstalledRelatedApps(){
  if(appInstalled || !('getInstalledRelatedApps' in navigator))return;
  navigator.getInstalledRelatedApps().then(function(apps){
    if(apps&&apps.length)markAppInstalled();
  }).catch(function(){});
}
if(isStandaloneApp())markAppInstalled();
try{
  var displayModeQuery=window.matchMedia('(display-mode: standalone)');
  if(displayModeQuery.addEventListener)displayModeQuery.addEventListener('change',function(e){
    if(e.matches)markAppInstalled();
  });
}catch(e){}
function allExercises(){return EX.concat(state.customExercises);}
function exName(id){var e=allExercises().filter(function(x){return x.id===id;})[0];return e?e.ar+' • '+e.en:id;}
function localDateStr(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);}
function today(){return localDateStr(new Date());}
function lastEntry(exId,beforeId){
  var best=null;
  state.sessions.forEach(function(s){ if(s.id===beforeId)return;
    s.entries.forEach(function(en){ if(en.exId===exId && en.sets.length) best={date:s.date,sets:en.sets}; }); });
  return best;
}
function prOf(exId){var pr=0;state.sessions.forEach(function(s){s.entries.forEach(function(en){
  if(en.exId===exId)en.sets.forEach(function(st){if(st.w>pr)pr=st.w;});});});return pr;}
function activeProgram(){return state.programs.filter(function(p){return p.id===state.activeProgramId;})[0]||null;}

/* ---------- back-button navigation (navStack) ---------- */
/*nav-start*/
var navStack=[];
function pushNav(fn){navStack.push(fn);try{history.pushState({alf:navStack.length},'');}catch(e){}}
function popNav(after){
  if(navStack.length){
    var fn=navStack[navStack.length-1];
    navStack[navStack.length-1]=function(){fn();if(after)after();};
    history.back();
  }else if(after)after();
}
window.addEventListener('popstate',function(){var fn=navStack.pop();if(fn)fn();});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&navStack.length)history.back();});
function openSheet(){var s=$('sheet');if(!s.classList.contains('open')){s.classList.add('open');
  pushNav(function(){s.classList.remove('open');});}return s;}
/*nav-end*/


/* ---------- rest timer ---------- */
var restTimer={left:0,total:0,interval:null,endsAt:0};
/* create/resume audio inside a user gesture so iOS does not keep it suspended */
function unlockAudio(){try{
  var ctx=beep.ctx||(beep.ctx=new (window.AudioContext||window.webkitAudioContext)());
  if(ctx.state==='suspended'&&ctx.resume)ctx.resume();
}catch(e){}}
function beep(){try{unlockAudio();var ctx=beep.ctx;if(!ctx)return;
  [0,0.25,0.5].forEach(function(d){var o=ctx.createOscillator(),g=ctx.createGain();
    o.frequency.value=880;o.connect(g);g.connect(ctx.destination);
    g.gain.setValueAtTime(0.001,ctx.currentTime+d);
    g.gain.exponentialRampToValueAtTime(0.25,ctx.currentTime+d+0.03);
    g.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+d+0.2);
    o.start(ctx.currentTime+d);o.stop(ctx.currentTime+d+0.22);});}catch(e){}}
function fmtClock(sec){var m=Math.floor(sec/60),s=sec%60;return m+':'+(s<10?'0':'')+s;}
function drawRestBar(){
  var bar=$('restbar');if(!bar)return;
  if(restTimer.left<=0&&!restTimer.interval){bar.hidden=true;return;}
  bar.hidden=false;
  $('resttime').textContent=fmtClock(Math.max(0,restTimer.left));
  var pct=restTimer.total?Math.round(100*(1-restTimer.left/restTimer.total)):0;
  $('restfill').style.width=pct+'%';
}
function stopRest(silent){
  if(restTimer.interval)clearInterval(restTimer.interval);
  restTimer.interval=null;restTimer.left=0;restTimer.endsAt=0;drawRestBar();
  if(!silent)toast('أُلغي مؤقّت الراحة');
}
function restTick(){
  if(!restTimer.interval)return;
  /* real clock, not tick counting: a locked/throttled screen cannot stretch the rest */
  restTimer.left=Math.ceil((restTimer.endsAt-Date.now())/1000);
  if(restTimer.left<=0){
    restTimer.left=0;
    clearInterval(restTimer.interval);restTimer.interval=null;restTimer.endsAt=0;
    drawRestBar();
    beep();if(navigator.vibrate)navigator.vibrate([200,100,200]);
    toast('انتهت الراحة — ابدأ الجولة التالية');
    setTimeout(drawRestBar,4000);
    return;
  }
  drawRestBar();
}
function startRest(seconds){
  unlockAudio();
  var sec=Math.max(5,Math.round(seconds||state.settings.restSeconds||90));
  if(restTimer.interval)clearInterval(restTimer.interval);
  restTimer.left=sec;restTimer.total=sec;restTimer.endsAt=Date.now()+sec*1000;drawRestBar();
  restTimer.interval=setInterval(restTick,1000);
}
function maybeAutoRest(){
  if(state.settings.restEnabled)startRest(state.settings.restSeconds);
}

/* ---------- weight increase suggestion ---------- */
/*suggest-start*/
function suggestWeight(exId){
  var last=lastEntry(exId);
  if(!last||last.sets.length<2)return null;
  var allHigh=last.sets.every(function(s){return s.r>=12&&s.w>0;});
  if(!allHigh)return null;
  var top=Math.max.apply(null,last.sets.map(function(s){return s.w;}));
  var ex=allExercises().filter(function(x){return x.id===exId;})[0];
  var inc=(ex&&(ex.muscle==='أرجل'||ex.muscle==='سمانة'))?5:2.5;
  return {from:top,to:top+inc,inc:inc,sets:last.sets.length,
    reason:'أكملت '+last.sets.length+' جولات بـ12 تكراراً أو أكثر بوزن '+top+' كغ في جلستك السابقة، جرّب '+ (top+inc) +' كغ اليوم.'};
}
/*suggest-end*/

/* ---------- exercise guide ---------- */
function openGuide(ex){
  var sheet=openSheet();sheet.innerHTML='';
  sheet.appendChild(el('h3',null,ex.ar+' • '+ex.en));
  var g=GUIDES[ex.en];
  if(g){
    sheet.appendChild(el('div','muted','العضلة المستهدفة: '+g.target+' ('+ex.muscle+')'));
    sheet.appendChild(el('h3',null,'طريقة الأداء'));
    sheet.appendChild(el('div','guidetext',g.steps));
    sheet.appendChild(el('h3',null,'أخطاء شائعة'));
    sheet.appendChild(el('div','guidetext',g.mistakes));
  }else{
    sheet.appendChild(el('div','muted','العضلة: '+ex.muscle));
    if(ex.guide)sheet.appendChild(el('div','guidetext',ex.guide));
    var ta=el('textarea','search');ta.rows=4;ta.placeholder='اكتب شرح تمرينك الخاص هنا (اختياري)…';
    ta.value=ex.guide||'';
    sheet.appendChild(ta);
    var sv=el('button','bigbtn','حفظ الشرح');
    sv.addEventListener('click',function(){ex.guide=ta.value.trim();save();toast('تم حفظ الشرح ✓');});
    sheet.appendChild(sv);
  }
  var sug=suggestWeight(ex.id);
  if(sug)sheet.appendChild(el('div','calcbox','اقتراح زيادة الوزن: '+sug.reason));
  var close=el('button','ghostbtn','إغلاق');
  close.addEventListener('click',function(){popNav();});
  sheet.appendChild(close);
}


/* ---------- weekly statistics ---------- */
/*stats-start*/
function weekStart(dateStr){
  var d=new Date(dateStr+'T12:00:00');
  var dow=(d.getDay()+6)%7; // Monday=0
  d.setDate(d.getDate()-dow);
  return localDateStr(d);
}
function addDays(dateStr,n){
  var d=new Date(dateStr+'T12:00:00');d.setDate(d.getDate()+n);
  return localDateStr(d);
}
function weeklyStats(refDate){
  var start=weekStart(refDate||today());
  var end=addDays(start,7);
  var prevStart=addDays(start,-7);
  function agg(from,to){
    var sessions=0,sets=0,volume=0,days={};
    state.sessions.forEach(function(s){
      if(s.date>=from&&s.date<to){sessions++;days[s.date]=true;
        s.entries.forEach(function(e){e.sets.forEach(function(st){sets++;volume+=st.w*st.r;});});}});
    return {sessions:sessions,sets:sets,volume:Math.round(volume),days:Object.keys(days).length};
  }
  var cur=agg(start,end),prev=agg(prevStart,start);
  // strongest progress: biggest top-weight increase vs previous entry, or new PR this week
  var best=null;
  var byEx={};
  state.sessions.slice().sort(function(a,b){return a.date<b.date?-1:1;}).forEach(function(s){
    s.entries.forEach(function(e){
      var top=Math.max.apply(null,e.sets.map(function(x){return x.w;}));
      var prevTop=byEx[e.exId]||0;
      if(s.date>=start&&s.date<end&&prevTop&&top>prevTop){
        var gain=top-prevTop;
        if(!best||gain>=best.gain)best={exId:e.exId,from:prevTop,to:top,gain:gain};
      }
      if(top>prevTop)byEx[e.exId]=top;
    });});
  // streak: consecutive training days ending today or yesterday
  var daySet={};state.sessions.forEach(function(s){daySet[s.date]=true;});
  var streak=0,cursor=today();
  if(!daySet[cursor])cursor=addDays(cursor,-1);
  while(daySet[cursor]){streak++;cursor=addDays(cursor,-1);}
  return {start:start,cur:cur,prev:prev,best:best,streak:streak};
}
/*stats-end*/

/* ---------- workout reminders ---------- */
var WEEKDAYS=[{id:6,label:'السبت'},{id:0,label:'الأحد'},{id:1,label:'الاثنين'},{id:2,label:'الثلاثاء'},{id:3,label:'الأربعاء'},{id:4,label:'الخميس'},{id:5,label:'الجمعة'}];
function isTrainingDay(date){
  var r=state.settings.reminders;
  return r.enabled&&r.days.indexOf((date||new Date()).getDay())>-1;
}
function checkReminder(){
  var r=state.settings.reminders;
  if(!r.enabled||!isTrainingDay())return;
  var now=new Date();
  var hhmm=('0'+now.getHours()).slice(-2)+':'+('0'+now.getMinutes()).slice(-2);
  if(hhmm<r.time)return;
  if(r.lastNotified===today())return;
  var trained=state.sessions.some(function(s){return s.date===today();});
  if(trained)return;
  r.lastNotified=today();save();
  toast('اليوم يوم تمرين — هل أنت جاهز؟');
  if('Notification' in window&&Notification.permission==='granted'){
    try{
      if(navigator.serviceWorker&&navigator.serviceWorker.ready){
        navigator.serviceWorker.ready.then(function(reg){
          reg.showNotification('Alforsan — يوم تمرين',{body:'اليوم من أيام تمرينك. افتح التطبيق وابدأ جلستك.',icon:'icon-192.png'});
        }).catch(function(){});
      }else new Notification('Alforsan — يوم تمرين',{body:'اليوم من أيام تمرينك. افتح التطبيق وابدأ جلستك.'});
    }catch(e){}
  }
}

/* ---------- share progress card ---------- */
function shareCard(title,lines){
  var c=document.createElement('canvas');c.width=900;c.height=900;
  var x=c.getContext('2d');
  x.fillStyle='#eef3f8';x.fillRect(0,0,900,900);
  x.fillStyle='#174e7e';x.fillRect(0,0,900,190);
  x.fillStyle='#ffffff';x.font='800 64px system-ui,sans-serif';x.textAlign='center';
  x.fillText('Alforsan',450,95);
  x.font='28px system-ui,sans-serif';x.fillStyle='#bcd4ea';
  x.fillText('أوزانك وتقدّمك، من دون أن تنسى شيئاً',450,148);
  x.fillStyle='#16324a';x.font='800 52px system-ui,sans-serif';
  x.fillText(title,450,300);
  x.font='38px system-ui,sans-serif';x.fillStyle='#2470b3';
  lines.forEach(function(l,i){x.fillText(l,450,400+i*70);});
  x.fillStyle='#55708a';x.font='26px system-ui,sans-serif';
  x.fillText('alforsan-gym.pages.dev',450,830);
  var img=new Image();
  function done(){
    c.toBlob(function(blob){
      if(!blob){toast('تعذّر إنشاء الصورة');return;}
      var file=new File([blob],'alforsan-progress.png',{type:'image/png'});
      if(navigator.canShare&&navigator.canShare({files:[file]})){
        navigator.share({files:[file],title:'Alforsan'}).catch(function(){});
      }else{
        var a=document.createElement('a');a.href=URL.createObjectURL(blob);
        a.download='alforsan-progress.png';a.click();
        toast('تم تنزيل بطاقة التقدم ✓');
      }
    },'image/png');
  }
  img.onload=function(){x.drawImage(img,390,640,120,120);done();};
  img.onerror=done;
  img.src='icon-192.png';
}
function shareExerciseProgress(exId){
  var pr=prOf(exId);
  var pts=[];
  state.sessions.forEach(function(s){s.entries.forEach(function(e){
    if(e.exId===exId)pts.push({date:s.date,top:Math.max.apply(null,e.sets.map(function(x){return x.w;}))});});});
  var lines=['الرقم القياسي: '+pr+' كغ'];
  if(pts.length>1)lines.push('من '+pts[0].top+' كغ إلى '+pts[pts.length-1].top+' كغ');
  lines.push('جلسات مسجلة: '+pts.length);
  shareCard(exName(exId).split(' •')[0],lines);
}

/* ---------- tabs ---------- */
var currentTab='home';
document.querySelectorAll('.tabbtn').forEach(function(b){b.addEventListener('click',function(){showTab(b.dataset.tab);});});
function showTab(t,fromBack){
  if(!fromBack&&t!==currentTab){var prev=currentTab;pushNav(function(){showTab(prev,true);});}
  currentTab=t;
  document.querySelectorAll('.tabbtn').forEach(function(b){b.classList.toggle('on',b.dataset.tab===t);});
  ['home','programs','exercises','fitness','progress','settings'].forEach(function(x){$('tab-'+x).hidden=x!==t;});
  if(t==='home')renderHome(); if(t==='programs')renderPrograms();
  if(t==='exercises')renderExercises(); if(t==='fitness')renderFitness(); if(t==='progress')renderProgress(); if(t==='settings')renderSettings();
  window.scrollTo(0,0);
}

/* ---------- home / workout ---------- */
var workout=null; // {dayName, entries:{exId:[{w,r}]}}
function renderHome(){
  var box=$('tab-home');box.innerHTML='';
  var phase=state.phases.filter(function(p){return p.id===state.activePhaseId;})[0];
  if(phase){var pc=el('div','card phase');
    pc.appendChild(el('div','cardtitle',(phase.type==='cut'?'فترة تنشيف':'فترة تضخيم')+' — من '+phase.start));
    pc.appendChild(el('div','muted','الهدف: '+phase.cal+' سعرة • '+phase.protein+'غ بروتين'));
    var bw=state.bodyWeights[state.bodyWeights.length-1];
    if(bw)pc.appendChild(el('div','muted','آخر وزن جسم: '+bw.w+' كغ ('+bw.date+')'));
    var mealBtn=el('button','bigbtn mealbtn');
    mealBtn.type='button';
    mealBtn.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 17h16"/><path d="M5 17a7 7 0 0 1 14 0"/><path d="M12 10V8"/><circle cx="12" cy="7" r="1"/></svg><span>خطة التغذية المقترحة</span>';
    mealBtn.addEventListener('click',function(){
      showTab('progress');
      requestAnimationFrame(function(){
        var target=document.getElementById('nutrition-plan');
        if(target)target.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
      });
    });
    pc.appendChild(mealBtn);
    box.appendChild(pc);}
  if(isTrainingDay()&&!state.sessions.some(function(x){return x.date===today();})){
    var rb=el('div','card phase');
    rb.appendChild(el('div','extitle','اليوم من أيام تمرينك'));
    rb.appendChild(el('div','muted','حسب تذكيرك في الإعدادات، اليوم يوم تمرين ولم تسجّل جلسة بعد.'));
    box.appendChild(rb);}
  if(workout){renderWorkout(box);return;}
  var prog=activeProgram();
  var hero=el('div','card hero');
  hero.appendChild(el('div','herotitle','هل أنت جاهز للتمرين؟'));
  if(prog){
    hero.appendChild(el('div','muted','جدولك الحالي: '+prog.name));
    prog.days.forEach(function(d){
      var b=el('button','bigbtn','ابدأ: '+d.name);
      b.addEventListener('click',function(){startWorkout(d);});
      hero.appendChild(b);});
  }else{
    hero.appendChild(el('div','muted','اختر جدولاً جاهزاً أو رتّب أيامك بنفسك'));
    var b2=el('button','bigbtn','اختر جدولك');b2.addEventListener('click',function(){showTab('programs');});
    hero.appendChild(b2);
  }
  var free=el('button','ghostbtn','تمرين حر من دون جدول');
  free.addEventListener('click',function(){startWorkout({name:'تمرين حر',exercises:[]});});
  hero.appendChild(free);
  box.appendChild(hero);
  if(state.sessions.length){
    box.appendChild(el('h3',null,'آخر جلساتك التدريبية'));
    state.sessions.slice(-5).reverse().forEach(function(s){
      var c=el('div','card row');
      c.appendChild(el('div',null,s.dayName+' — '+s.date));
      c.appendChild(el('div','muted',s.entries.length+' تمرين'));
      var delS=el('button','smallbtn danger','حذف');
      delS.addEventListener('click',function(){
        if(!confirm('حذف تمرين '+s.dayName+' بتاريخ '+s.date+' نهائياً؟'))return;
        state.sessions=state.sessions.filter(function(x){return x.id!==s.id;});
        save();renderHome();toast('تم حذف الجلسة');});
      c.appendChild(delS);
      box.appendChild(c);});
  }
}
function startWorkout(d){
  workout={dayName:d.name,entries:{}};
  d.exercises.forEach(function(id){workout.entries[id]=[];});
  pushNav(function(){
    if(!workout)return;
    var hasSets=Object.keys(workout.entries).some(function(id){return workout.entries[id].length;});
    if(hasSets&&!confirm('هل تريد الخروج من التمرين من دون حفظ؟')){pushNav(arguments.callee);return;}
    workout=null;renderHome();
  });
  renderHome();
}
function renderWorkout(box){
  box.appendChild(el('h3',null,'تمرين: '+workout.dayName));
  Object.keys(workout.entries).forEach(function(exId){
    var c=el('div','card');
    var head=el('div','row');
    head.appendChild(el('div','extitle',exName(exId)));
    var pr=prOf(exId); if(pr)head.appendChild(el('div','prbadge','PR '+pr+' كغ'));
    c.appendChild(head);
    var last=lastEntry(exId);
    if(last)c.appendChild(el('div','muted','الجلسة السابقة ('+last.date+'): '+
      last.sets.map(function(s){return s.w+'×'+s.r;}).join(' ، ')));
    var sug=suggestWeight(exId);
    if(sug)c.appendChild(el('div','calcbox','اقتراح: جرّب '+sug.to+' كغ اليوم (+'+sug.inc+'). '+sug.reason));
    var exObj=allExercises().filter(function(x){return x.id===exId;})[0];
    if(exObj){var gb=el('button','smallbtn','شرح التمرين');
      gb.addEventListener('click',function(){openGuide(exObj);});
      c.appendChild(gb);}
    workout.entries[exId].forEach(function(st,i){
      var r=el('div','setrow');
      r.appendChild(el('span',null,'جولة '+(i+1)));
      var w=el('input');w.type='number';w.inputMode='decimal';w.value=st.w;w.placeholder='كغ';
      var reps=el('input');reps.type='number';reps.inputMode='numeric';reps.value=st.r;reps.placeholder='تكرار';
      w.addEventListener('input',function(){st.w=parseFloat(w.value)||0;});
      reps.addEventListener('input',function(){st.r=parseInt(reps.value)||0;});
      var del=el('button','smallbtn','حذف');
      del.addEventListener('click',function(){if(!confirm('حذف الجولة '+(i+1)+'؟'))return;workout.entries[exId].splice(i,1);renderHome();});
      r.appendChild(w);r.appendChild(el('span',null,'×'));r.appendChild(reps);r.appendChild(del);
      c.appendChild(r);});
    var add=el('button','ghostbtn','+ جولة');
    add.addEventListener('click',function(){
      var sets=workout.entries[exId];
      var prev=sets[sets.length-1]||(last&&last.sets[last.sets.length-1])||{w:'',r:''};
      var hadDone=sets.some(function(x){return x.w>0&&x.r>0;});
      sets.push({w:prev.w,r:prev.r});renderHome();
      if(hadDone)maybeAutoRest();});
    c.appendChild(add);
    var rm=el('button','smallbtn danger','إزالة التمرين');
    rm.addEventListener('click',function(){if(!confirm('إزالة '+exName(exId)+' من هذا التمرين؟'))return;delete workout.entries[exId];renderHome();});
    c.appendChild(rm);
    box.appendChild(c);
  });
  var restBtn=el('button','ghostbtn','بدء مؤقّت الراحة ('+fmtClock(state.settings.restSeconds||90)+')');
  restBtn.addEventListener('click',function(){startRest(state.settings.restSeconds);});
  box.appendChild(restBtn);
  var addEx=el('button','ghostbtn','+ أضف تمريناً');
  addEx.addEventListener('click',function(){pickExercise(function(id){
    if(!workout.entries[id])workout.entries[id]=[];renderHome();});});
  box.appendChild(addEx);
  var finish=el('button','bigbtn','✓ إنهاء وحفظ التمرين');
  finish.addEventListener('click',finishWorkout);
  box.appendChild(finish);
  var cancel=el('button','ghostbtn','إلغاء من دون حفظ');
  cancel.addEventListener('click',function(){workout=null;renderHome();popNav();});
  box.appendChild(cancel);
}
function finishWorkout(){
  var entries=Object.keys(workout.entries).map(function(id){
    return {exId:id,sets:workout.entries[id].filter(function(s){return s.w>0&&s.r>0;})};
  }).filter(function(e){return e.sets.length;});
  if(!entries.length){toast('سجّل جولة واحدة على الأقل');return;}
  var broken=[];
  entries.forEach(function(e){var pr=prOf(e.exId);
    var mx=Math.max.apply(null,e.sets.map(function(s){return s.w;}));
    if(pr&&mx>pr)broken.push(exName(e.exId).split(' •')[0]+' '+mx+' كغ');});
  state.sessions.push({id:'s'+Date.now(),date:today(),dayName:workout.dayName,entries:entries});
  workout=null;save();renderHome();popNav();
  var tt=$('toast');tt.classList.toggle('pr',!!broken.length);
  toast(broken.length?'رقم قياسي جديد: '+broken.join('، '):'تم حفظ التمرين ✓');
}
function pickExercise(cb){
  var sheet=openSheet();sheet.innerHTML='';
  sheet.appendChild(el('h3',null,'اختر تمريناً'));
  var search=el('input','search');search.placeholder='ابحث بالعربية أو الإنجليزية…';
  sheet.appendChild(search);
  var list=el('div','sheetlist');sheet.appendChild(list);
  function draw(){
    list.innerHTML='';var q=search.value.trim().toLowerCase();
    allExercises().filter(function(e){return !q||e.ar.indexOf(q)>-1||e.en.toLowerCase().indexOf(q)>-1;})
    .forEach(function(e){var b=el('button','listbtn',e.ar+' • '+e.en+' ('+e.muscle+')');
      b.addEventListener('click',function(){popNav(function(){cb(e.id);});});
      list.appendChild(b);});
  }
  search.addEventListener('input',draw);draw();
  var close=el('button','ghostbtn','إغلاق');
  close.addEventListener('click',function(){popNav();});
  sheet.appendChild(close);
}

/* ---------- programs ---------- */
function renderPrograms(){
  var box=$('tab-programs');box.innerHTML='';
  box.appendChild(el('h3',null,'جداولي التدريبية'));
  if(!state.programs.length)box.appendChild(el('div','muted','ليس لديك جدول بعد — اختر من الجداول الجاهزة أدناه أو أنشئ جدولك الخاص.'));
  state.programs.forEach(function(p){
    var c=el('div','card');
    var head=el('div','row');
    head.appendChild(el('div','extitle',p.name+(p.id===state.activeProgramId?' ✓ الحالي':'')));
    c.appendChild(head);
    p.days.forEach(function(d,di){
      var r=el('div','row');
      r.appendChild(el('div',null,d.name+' ('+d.exercises.length+' تمرين)'));
      var ed=el('button','smallbtn','تعديل');
      ed.addEventListener('click',function(){editDay(p,di);});
      var del=el('button','smallbtn danger','حذف اليوم');
      del.addEventListener('click',function(){if(!confirm('حذف يوم '+d.name+' من الجدول؟'))return;p.days.splice(di,1);save();renderPrograms();toast('تم حذف اليوم');});
      r.appendChild(ed);r.appendChild(del);c.appendChild(r);});
    var addDay=el('button','ghostbtn','+ يوم جديد');
    addDay.addEventListener('click',function(){
      var name=prompt('اسم اليوم:');if(!name)return;
      p.days.push({name:name,exercises:[]});save();renderPrograms();});
    c.appendChild(addDay);
    if(p.id!==state.activeProgramId){
      var act=el('button','bigbtn','اعتماد هذا الجدول');
      act.addEventListener('click',function(){state.activeProgramId=p.id;save();renderPrograms();toast('أصبح هذا جدولك الحالي ✓');});
      c.appendChild(act);}
    var delP=el('button','smallbtn danger','حذف الجدول');
    delP.addEventListener('click',function(){
      if(!confirm('حذف جدول '+p.name+'؟'))return;
      state.programs=state.programs.filter(function(x){return x.id!==p.id;});
      if(state.activeProgramId===p.id)state.activeProgramId=null;
      save();renderPrograms();});
    c.appendChild(delP);
    box.appendChild(c);});
  var mine=el('button','bigbtn','+ أنشئ جدولي الخاص');
  mine.addEventListener('click',function(){
    var name=prompt('اسم جدولك:');if(!name)return;
    var p={id:'p'+Date.now(),name:name,days:[{name:'يوم 1',exercises:[]}]};
    state.programs.push(p);state.activeProgramId=p.id;save();renderPrograms();});
  box.appendChild(mine);
  box.appendChild(el('h3',null,'جداول جاهزة'));
  TEMPLATES.forEach(function(t){
    var c=el('div','card');
    c.appendChild(el('div','extitle',t.name));
    c.appendChild(el('div','muted',t.desc+' — '+t.days.map(function(d){return d.name;}).join('، ')));
    var b=el('button','ghostbtn','استخدم هذا الجدول');
    b.addEventListener('click',function(){
      var copy=JSON.parse(JSON.stringify(t));copy.id='p'+Date.now();
      state.programs.push(copy);state.activeProgramId=copy.id;save();renderPrograms();
      toast('أصبح هذا جدولك، ويمكنك تعديله ✓');});
    c.appendChild(b);box.appendChild(c);});
}
function editDay(p,di){
  var d=p.days[di];var sheet=openSheet();sheet.innerHTML='';
  sheet.appendChild(el('h3',null,'تعديل: '+d.name));
  var list=el('div','sheetlist');sheet.appendChild(list);
  function draw(){list.innerHTML='';
    d.exercises.forEach(function(id,i){
      var r=el('div','row');r.appendChild(el('div',null,exName(id)));
      var del=el('button','smallbtn danger','حذف');
      del.addEventListener('click',function(){if(!confirm('حذف '+exName(id)+' من هذا اليوم؟'))return;d.exercises.splice(i,1);save();draw();});
      r.appendChild(del);list.appendChild(r);});}
  draw();
  var add=el('button','ghostbtn','+ أضف تمريناً');
  add.addEventListener('click',function(){pickExercise(function(id){
    d.exercises.push(id);save();editDay(p,di);});});
  sheet.appendChild(add);
  var close=el('button','bigbtn','تم');
  close.addEventListener('click',function(){popNav(function(){renderPrograms();});});
  sheet.appendChild(close);
}

/* ---------- exercises ---------- */
function renderExercises(){
  var box=$('tab-exercises');box.innerHTML='';
  var search=el('input','search');search.placeholder='ابحث بالعربية أو الإنجليزية…';
  box.appendChild(search);
  var list=el('div');box.appendChild(list);
  function draw(){
    list.innerHTML='';var q=search.value.trim().toLowerCase();
    MUSCLES.forEach(function(m){
      var items=allExercises().filter(function(e){return e.muscle===m&&
        (!q||e.ar.indexOf(q)>-1||e.en.toLowerCase().indexOf(q)>-1);});
      if(!items.length)return;
      list.appendChild(el('h3',null,m));
      items.forEach(function(e){
        var c=el('div','card row');
        c.appendChild(el('div',null,e.ar+' • '+e.en));
        var pr=prOf(e.id);if(pr)c.appendChild(el('div','prbadge','PR '+pr));
        var gb2=el('button','smallbtn','الشرح');
        (function(ex){gb2.addEventListener('click',function(){openGuide(ex);});})(e);
        c.appendChild(gb2);
        if(state.customExercises.some(function(x){return x.id===e.id;})){
          var delE=el('button','smallbtn danger','حذف');
          delE.addEventListener('click',function(){
            if(!confirm('حذف تمرينك الخاص '+e.ar+'؟ سيُحذف من جداولك وسجلاته وأرقامه القياسية.'))return;
            state.customExercises=state.customExercises.filter(function(x){return x.id!==e.id;});
            state.programs.forEach(function(p){p.days.forEach(function(d){
              d.exercises=d.exercises.filter(function(id){return id!==e.id;});});});
            state.sessions.forEach(function(ss){ss.entries=ss.entries.filter(function(en){return en.exId!==e.id;});});
            state.sessions=state.sessions.filter(function(ss){return ss.entries.length;});
            save();renderExercises();toast('تم حذف الجلسة');});
          c.appendChild(delE);}
        list.appendChild(c);});});
  }
  search.addEventListener('input',draw);draw();
  var add=el('button','bigbtn','+ أضف تمريناً خاصاً بك');
  add.addEventListener('click',function(){
    var ar=prompt('اسم التمرين بالعربية:');if(!ar)return;
    var en=prompt('اسمه بالإنجليزية (اختياري):')||ar;
    var muscle=prompt('العضلة ('+MUSCLES.join('، ')+'):','صدر');
    if(MUSCLES.indexOf(muscle)<0)muscle='صدر';
    var guide=prompt('شرح التمرين (اختياري، اتركه فارغاً إن لم ترد):')||'';
    state.customExercises.push({id:'c'+Date.now(),ar:ar,en:en,muscle:muscle,guide:guide});
    save();renderExercises();toast('تمت إضافة التمرين ✓');});
  box.appendChild(add);
}

/* ---------- fitness (اللياقة) v2.6: برنامجا رجال ونساء ---------- */
/*fitness-logic-start*/
var FIT_GENDERS=[
  {id:'male',label:'رجل'},
  {id:'female',label:'امرأة'}];
function fitGender(id){return (id==='male'||id==='female')?id:null;}
/* الشدة مختلفة بين البرنامجين: برنامج الرجال فترات عمل أطول وراحة أقصر
   وحركات أعلى صدمة، وبرنامج النساء حركات منخفضة الصدمة بإيقاع متحكم فيه
   وراحة أطول قليلاً. المستويات الثلاثة موجودة في كليهما. */
var FIT_LEVELS={
 male:[
  {id:'beginner',label:'مبتدئ',rounds:1,rest:20,roundRest:45},
  {id:'intermediate',label:'متوسط',rounds:2,rest:15,roundRest:45},
  {id:'advanced',label:'متقدم',rounds:3,rest:10,roundRest:60}],
 female:[
  {id:'beginner',label:'مبتدئ',rounds:1,rest:25,roundRest:60},
  {id:'intermediate',label:'متوسط',rounds:2,rest:20,roundRest:60},
  {id:'advanced',label:'متقدم',rounds:3,rest:15,roundRest:75}]};
function fitLevelsFor(gender){return FIT_LEVELS[fitGender(gender)||'male'];}
function fitLevel(id,gender){
  var levels=fitLevelsFor(gender);
  for(var i=0;i<levels.length;i++)if(levels[i].id===id)return levels[i];
  return levels[0];
}
function fitLevelIndex(id,gender){return fitLevelsFor(gender).indexOf(fitLevel(id,gender));}
var FIT_PROGRAMS={
 male:{
  routines:[
   {id:'cardio-m',name:'كارديو منزلي مكثّف',desc:'حركات سريعة في مكانك ترفع نبضك، من دون أي أدوات. خفّف السرعة متى احتجت.',
    exercises:[
     {id:'m-march',ar:'مشي سريع في المكان',how:'ارفع ركبتيك وحرّك ذراعيك بقوة مع بقاء تنفسك منتظماً.',sec:[30,45,60]},
     {id:'m-knees',ar:'رفع الركب عالياً بالتناوب',how:'ارفع كل ركبة نحو صدرك بسرعة متحكم فيها، وظهرك مستقيم.',sec:[25,40,50]},
     {id:'m-jacks',ar:'قفز مع فتح الذراعين والساقين',how:'قفزة تفتح فيها قدميك وذراعيك ثم تعود. إن آلمتك ركبتاك فاخطُ جانباً بسرعة بدلاً من القفز.',sec:[25,40,50]},
     {id:'m-climber',ar:'متسلق الجبال',how:'من وضع الضغط قرّب ركبتيك نحو صدرك بالتناوب، ووركاك ثابتان قدر الإمكان.',sec:[25,40,50]},
     {id:'m-skater',ar:'خطوات المتزلج الجانبية',how:'اقفز أو اخطُ جانباً من قدم إلى أخرى مع ثني الركبة قليلاً ولمس الأرض باليد المقابلة.',sec:[25,40,50]},
     {id:'m-thrust',ar:'انحناء ومدّ الساقين للخلف',how:'انحنِ وضع يديك على الأرض، مدّ ساقيك للخلف إلى وضع الضغط ثم أعدهما وقف. من دون قفز.',sec:[20,35,45]}]},
   {id:'strength-m',name:'قوة وزن الجسم',desc:'تمارين قوة بوزن جسمك في البيت، من دون أي أدوات.',
    exercises:[
     {id:'m-pushup',ar:'ضغط',how:'المبتدئ: على الركبتين. المتوسط والمتقدم: على الأرض. جسمك خط مستقيم واحد من الرأس إلى الكعب.',sec:[25,40,55]},
     {id:'m-squat',ar:'سكوات وزن الجسم',how:'انزل بوركيك للخلف كأنك تجلس على كرسي، وركبتاك باتجاه أصابع قدميك، ثم قف بقوة.',sec:[30,45,60]},
     {id:'m-diamond',ar:'ضغط بيدين متقاربتين',how:'يداك تحت صدرك متقاربتان، انزل بتحكم وادفع. المبتدئ على الركبتين.',sec:[20,35,45]},
     {id:'m-lunge',ar:'اندفاع خلفي بالتناوب',how:'اخطُ للخلف بساق واحدة وانزل حتى تقترب الركبة الخلفية من الأرض ثم عد، وبدّل الساقين.',sec:[30,45,60]},
     {id:'m-plank-tap',ar:'بلانك مع لمس الكتف',how:'من وضع الضغط العالي المس كتفك بيدك المقابلة بالتناوب، ووركاك ثابتان لا يتمايلان.',sec:[25,40,55]},
     {id:'m-bridge1',ar:'جسر الورك بساق واحدة بالتناوب',how:'استلقِ وارفع وركيك مع مدّ ساق واحدة، ثم انزل وبدّل الساق. المبتدئ بالساقين معاً.',sec:[30,45,60]},
     {id:'m-superman',ar:'سوبرمان للظهر',how:'استلقِ على بطنك وارفع ذراعيك وساقيك قليلاً عن الأرض ثم انزل ببطء.',sec:[25,40,50]}]}],
  challenges:[
   {id:'m-walk',ar:'مشي سريع متواصل',target:['12 دقيقة','18 دقيقة','25 دقيقة'],minutes:[12,18,25]},
   {id:'m-pushups',ar:'ضغط على دفعات',target:['4 دفعات × 8 مرات (ركب عند الحاجة)','4 دفعات × 15 مرة','5 دفعات × 20 مرة'],minutes:[6,8,10]},
   {id:'m-squats',ar:'سكوات وزن الجسم على دفعات',target:['3 دفعات × 15 مرة','4 دفعات × 20 مرة','4 دفعات × 30 مرة'],minutes:[6,8,11]},
   {id:'m-plank',ar:'بلانك بمجموع متراكم',target:['مجموع دقيقة ونصف','مجموع 3 دقائق','مجموع 4 دقائق'],minutes:[4,6,8]},
   {id:'m-stairs',ar:'صعود الدرج ونزوله بهدوء',target:['6 دقائق','10 دقائق','15 دقيقة'],minutes:[6,10,15]},
   {id:'m-climber',ar:'متسلق الجبال على دفعات',target:['3 دفعات × 25 ثانية','4 دفعات × 40 ثانية','5 دفعات × 50 ثانية'],minutes:[4,6,8]},
   {id:'m-steps',ar:'خطوات خلال اليوم',target:['7000 خطوة','9000 خطوة','11000 خطوة'],minutes:[35,45,55]},
   {id:'m-jacks',ar:'قفز خفيف أو خطوات جانبية سريعة على دفعات',target:['4 دفعات × 30 ثانية','5 دفعات × 45 ثانية','6 دفعات × 60 ثانية'],minutes:[5,7,10]},
   {id:'m-lunges',ar:'اندفاع خلفي على دفعات',target:['3 دفعات × 8 مرات لكل ساق','3 دفعات × 12 مرة لكل ساق','4 دفعات × 15 مرة لكل ساق'],minutes:[6,8,11]},
   {id:'m-march',ar:'مشي سريع في المكان على فترات',target:['3 فترات × 3 دقائق','4 فترات × 3 دقائق','4 فترات × 5 دقائق'],minutes:[9,12,20]},
   {id:'m-core',ar:'بلانك جانبي بالتناوب',target:['25 ثانية لكل جانب × مرتين','40 ثانية لكل جانب × مرتين','60 ثانية لكل جانب × 3 مرات'],minutes:[3,5,7]},
   {id:'m-stretch',ar:'إطالة وتمدد هادئ لكامل الجسم',target:['8 دقائق','10 دقائق','12 دقيقة'],minutes:[8,10,12]}]},
 female:{
  routines:[
   {id:'cardio-f',name:'كارديو منزلي منخفض الصدمة',desc:'حركة نشيطة في مكانك من دون قفز، من دون أي أدوات. زد سرعتك بقدر راحتك.',
    exercises:[
     {id:'f-march',ar:'مشي في المكان',how:'ارفع ركبتيك بالتناوب بقدر مريح وحرّك ذراعيك طبيعياً.',sec:[30,40,50]},
     {id:'f-sidestep',ar:'خطوات جانبية مع رفع الذراعين',how:'اخطُ يميناً ثم يساراً مع ثني الركبتين قليلاً ورفع الذراعين جانباً.',sec:[30,40,50]},
     {id:'f-heeltap',ar:'لمس الكعب للأمام بالتناوب',how:'مدّ ساقك للأمام والمس الأرض بكعبك ثم عد، وبدّل الساقين بإيقاع ثابت.',sec:[30,40,50]},
     {id:'f-knees',ar:'رفع الركب بالتناوب',how:'ارفع كل ركبة نحو صدرك بقدر مريح، وحافظي على ظهرك مستقيماً وبطنك مشدوداً قليلاً.',sec:[25,35,45]},
     {id:'f-steptouch',ar:'خطوة ولمسة جانبية',how:'اخطُ جانباً والمس الأرض بأصابع القدم الأخرى، ثم اعكس الاتجاه بحركة انسيابية.',sec:[30,40,50]},
     {id:'f-oblique',ar:'لمس الركبة بالمرفق المقابل واقفة',how:'ارفع ركبتك وقرّب مرفقك المقابل منها بتدوير خفيف للجذع، وبدّل الجانبين ببطء وتحكم.',sec:[25,35,45]}]},
   {id:'strength-f',name:'قوة وتوازن بوزن الجسم',desc:'تمارين قوة وتوازن بوزن جسمك في البيت، من دون أي أدوات. تمسّكي بحائط أو كرسي عند الحاجة للتوازن.',
    exercises:[
     {id:'f-squat',ar:'سكوات وزن الجسم',how:'انزلي بوركيك للخلف كأنك تجلسين على كرسي، وركبتاك باتجاه أصابع قدميك، ثم قفي ببطء.',sec:[30,40,50]},
     {id:'f-bridge',ar:'جسر الورك',how:'استلقي على ظهرك وارفعي وركيك حتى يستقيم جسمك من الركبتين إلى الكتفين، اضغطي ثانية ثم انزلي ببطء.',sec:[30,45,55]},
     {id:'f-kickback',ar:'ركلة للخلف على أربع',how:'على يديك وركبتيك ادفعي ساقاً واحدة للخلف والأعلى مع ثبات الوركين، ثم بدّلي الساق في منتصف الوقت.',sec:[30,40,50]},
     {id:'f-firehydrant',ar:'فتح الورك جانباً على أربع',how:'على يديك وركبتيك افتحي ركبتك جانباً مع بقاء الوركين مواجهين للأرض، ثم بدّلي الجانب في منتصف الوقت.',sec:[25,35,45]},
     {id:'f-pushup',ar:'ضغط على الحائط أو الركبتين',how:'المبتدئة: على الحائط. المتوسطة والمتقدمة: على الركبتين أو الأرض. جسمك خط مستقيم واحد.',sec:[25,35,45]},
     {id:'f-birddog',ar:'الطائر والكلب',how:'على يديك وركبتيك مدّي ذراعاً وساقها المقابلة بخط مستقيم، اثبتي ثانيتين ثم بدّلي الجانبين.',sec:[30,40,50]},
     {id:'f-leglift',ar:'رفع الساق جانباً واقفة',how:'تمسّكي بكرسي وارفعي ساقك جانباً ببطء من دون ميلان الجذع، ثم بدّلي الساق في منتصف الوقت.',sec:[25,35,45]},
     {id:'f-plank',ar:'بلانك',how:'استندي على ساعديك وأصابع قدميك وجسمك مستقيم. المبتدئة يمكنها إسناد ركبتيها.',sec:[20,35,50]}]}],
  challenges:[
   {id:'f-walk',ar:'مشي متواصل بإيقاع نشيط',target:['10 دقائق','15 دقيقة','22 دقيقة'],minutes:[10,15,22]},
   {id:'f-bridge',ar:'جسر الورك على دفعات',target:['3 دفعات × 12 مرة','3 دفعات × 18 مرة','4 دفعات × 22 مرة'],minutes:[5,7,9]},
   {id:'f-squats',ar:'سكوات وزن الجسم على دفعات',target:['3 دفعات × 10 مرات','3 دفعات × 16 مرة','4 دفعات × 20 مرة'],minutes:[5,7,9]},
   {id:'f-plank',ar:'بلانك بمجموع متراكم',target:['مجموع دقيقة واحدة','مجموع دقيقتين','مجموع 3 دقائق ونصف'],minutes:[3,5,7]},
   {id:'f-balance',ar:'توازن على ساق واحدة بالتناوب',target:['30 ثانية لكل ساق × مرتين','45 ثانية لكل ساق × مرتين','دقيقة لكل ساق × 3 مرات'],minutes:[3,4,7]},
   {id:'f-steps',ar:'خطوات خلال اليوم',target:['6000 خطوة','8000 خطوة','10000 خطوة'],minutes:[30,40,50]},
   {id:'f-leglift',ar:'رفع الساق جانباً على دفعات',target:['3 دفعات × 10 مرات لكل ساق','3 دفعات × 14 مرة لكل ساق','4 دفعات × 16 مرة لكل ساق'],minutes:[5,7,9]},
   {id:'f-march',ar:'مشي في المكان على فترات',target:['3 فترات × دقيقتين','3 فترات × 3 دقائق','4 فترات × 4 دقائق'],minutes:[6,9,16]},
   {id:'f-pushups',ar:'ضغط حائط أو ركب على دفعات',target:['3 دفعات × 8 مرات','3 دفعات × 12 مرة','4 دفعات × 15 مرة'],minutes:[5,7,9]},
   {id:'f-walk-meals',ar:'مشي خفيف بعد الوجبات',target:['5 دقائق بعد وجبة واحدة','5 دقائق بعد وجبتين','10 دقائق بعد وجبتين'],minutes:[5,10,20]},
   {id:'f-core',ar:'بلانك جانبي بالتناوب',target:['20 ثانية لكل جانب × مرتين','30 ثانية لكل جانب × مرتين','45 ثانية لكل جانب × 3 مرات'],minutes:[3,4,6]},
   {id:'f-stretch',ar:'إطالة وتمدد هادئ لكامل الجسم',target:['8 دقائق','10 دقائق','12 دقيقة'],minutes:[8,10,12]}]}};
function fitRoutinesFor(gender){return FIT_PROGRAMS[fitGender(gender)||'male'].routines;}
function fitChallengesFor(gender){return FIT_PROGRAMS[fitGender(gender)||'male'].challenges;}
function fitDayNumber(dateStr){
  var p=String(dateStr).split('-');
  return Math.floor(Date.UTC(+p[0],(+p[1])-1,+p[2])/86400000);
}
function fitAddDays(dateStr,n){
  return new Date((fitDayNumber(dateStr)+n)*86400000).toISOString().slice(0,10);
}
function fitChallengeFor(dateStr,gender){
  var list=fitChallengesFor(gender),n=fitDayNumber(dateStr),len=list.length;
  return list[((n%len)+len)%len];
}
function fitBuildSteps(routine,levelId,gender){
  var lv=fitLevel(levelId,gender),li=fitLevelIndex(levelId,gender),steps=[];
  for(var r=1;r<=lv.rounds;r++){
    routine.exercises.forEach(function(ex,i){
      steps.push({type:'work',exId:ex.id,label:ex.ar,how:ex.how,sec:ex.sec[li],round:r});
      var last=(r===lv.rounds&&i===routine.exercises.length-1);
      if(!last){
        if(i===routine.exercises.length-1)
          steps.push({type:'rest',label:'راحة بين الجولات',how:'تنفس بعمق واشرب قليلاً من الماء إن احتجت.',sec:lv.roundRest,round:r});
        else
          steps.push({type:'rest',label:'راحة',how:'تنفس بعمق واستعد للتمرين التالي.',sec:lv.rest,round:r});
      }
    });
  }
  return steps;
}
function fitTotalSeconds(steps){
  var t=0;steps.forEach(function(s){t+=s.sec;});return t;
}
function fitStreak(dates,todayStr){
  var set={};dates.forEach(function(d){set[d]=true;});
  var start=null;
  if(set[todayStr])start=todayStr;
  else if(set[fitAddDays(todayStr,-1)])start=fitAddDays(todayStr,-1);
  else return 0;
  var n=0,cur=start;
  while(set[cur]){n++;cur=fitAddDays(cur,-1);}
  return n;
}
function normalizeFitness(f){
  /* gender:null يعني لم يُختر بعد (بيانات قديمة بلا الحقل تفتح على شاشة
     الاختيار)، والجلسات والتحديات والسلسلة تبقى كما هي عند الاختيار والتبديل */
  var out={gender:null,level:'beginner',timerEnabled:true,sessions:[],challenges:[]};
  if(f&&typeof f==='object'){
    out.gender=fitGender(f.gender);
    if(f.level==='beginner'||f.level==='intermediate'||f.level==='advanced')out.level=f.level;
    if(typeof f.timerEnabled==='boolean')out.timerEnabled=f.timerEnabled;
    if(Array.isArray(f.sessions))out.sessions=f.sessions;
    if(Array.isArray(f.challenges))out.challenges=f.challenges;
  }
  return out;
}
function fitStats(fitness,todayStr){
  var f=normalizeFitness(fitness),minutes=0,dates=[];
  f.sessions.forEach(function(s){minutes+=(+s.minutes||0);if(s.date)dates.push(s.date);});
  f.challenges.forEach(function(c){minutes+=(+c.minutes||0);if(c.date)dates.push(c.date);});
  return {sessions:f.sessions.length,challenges:f.challenges.length,
    minutes:Math.round(minutes),streak:fitStreak(dates,todayStr)};
}
function fitAdvance(steps,idx,left){
  if(idx>=steps.length)return {idx:idx,left:0,done:true,changed:false};
  left--;
  if(left>0)return {idx:idx,left:left,done:false,changed:false};
  idx++;
  if(idx>=steps.length)return {idx:idx,left:0,done:true,changed:true};
  return {idx:idx,left:steps[idx].sec,done:false,changed:true};
}
/*fitness-logic-end*/

/*fitness-ui-start*/
var fitSession=null; /* {routine,level,steps,idx,left,paused,interval,elapsed,checked,nodes} */
function fitStopInterval(){
  if(fitSession&&fitSession.interval){clearInterval(fitSession.interval);fitSession.interval=null;}
}
function renderFitness(){
  if(fitSession){renderFitSession();return;}
  var box=$('tab-fitness');box.innerHTML='';
  var f=state.fitness,li=fitLevelIndex(f.level,f.gender);
  box.appendChild(el('h3',null,'اللياقة'));
  var safe=el('div','card');
  safe.appendChild(el('div','extitle','قبل أن تبدأ'));
  safe.appendChild(el('div','muted','أحمِ جسمك 3 إلى 5 دقائق بمشي خفيف وحركات بسيطة، وتوقف فوراً عند أي ألم أو دوار أو ضيق نفس غير معتاد. هذه تمارين عامة للياقة وليست علاجاً ولا بديلاً عن استشارة الطبيب إن كانت لديك حالة صحية.'));
  box.appendChild(safe);

  /* أول مرة: اختيار برنامج الرجال أو النساء، يُحفظ على الجهاز ويمكن تبديله
     لاحقاً من هنا. الاختيار والتبديل لا يمسّان الجلسات والتحديات والسلسلة. */
  box.appendChild(el('h3',null,f.gender?'برنامج اللياقة':'اختر برنامج اللياقة المناسب لك'));
  var gseg=el('div','seg');
  FIT_GENDERS.forEach(function(g){
    var b=el('button','segbtn'+(f.gender===g.id?' on':''),g.label);
    b.addEventListener('click',function(){
      if(f.gender===g.id)return;
      f.gender=g.id;save();renderFitness();
      toast('حُفظ اختيارك: برنامج '+(g.id==='male'?'الرجال':'النساء')+' ✓');
    });
    gseg.appendChild(b);
  });
  box.appendChild(gseg);
  box.appendChild(el('div','muted',f.gender?
    'لكل برنامج تمارينه وشدته وتحديه اليومي. يمكنك التبديل في أي وقت، ولن يضيع إنجازك أو سلسلة أيامك.':
    'لكل من الرجال والنساء تمارين وشدة وتحدٍّ يومي خاص به. اختر مرة واحدة وسيُحفظ اختيارك على جهازك، ويمكنك تغييره لاحقاً من هنا.'));
  if(!f.gender){
    var st0=fitStats(f,today());
    if(st0.sessions||st0.challenges){
      box.appendChild(el('div','muted','إنجازك السابق محفوظ كما هو: '+st0.sessions+' جلسة و'+st0.challenges+' تحدٍّ وسلسلة '+st0.streak+' يوم. اختر برنامجك للمتابعة من حيث توقفت.'));
    }
    return;
  }

  box.appendChild(el('h3',null,'مستواك'));
  var seg=el('div','seg seg3');
  fitLevelsFor(f.gender).forEach(function(lv){
    var b=el('button','segbtn'+(f.level===lv.id?' on':''),lv.label);
    b.addEventListener('click',function(){f.level=lv.id;save();renderFitness();});
    seg.appendChild(b);
  });
  box.appendChild(seg);
  box.appendChild(el('div','muted','المستوى يحدد مدة كل تمرين وعدد الجولات وهدف التحدي اليومي.'));

  var tog=el('button','ghostbtn',f.timerEnabled?'مؤقّت اللياقة: مفعّل (اضغط للإيقاف)':'مؤقّت اللياقة: متوقف (اضغط للتفعيل)');
  tog.addEventListener('click',function(){f.timerEnabled=!f.timerEnabled;save();renderFitness();});
  box.appendChild(tog);
  box.appendChild(el('div','muted',f.timerEnabled?
    'المؤقّت يقودك خطوة خطوة بين التمرين والراحة مع تنبيه صوتي واهتزاز.':
    'من دون مؤقّت: قائمة يدوية تؤشّر فيها إكمال كل تمرين بنفسك.'));

  var st=fitStats(f,today());
  box.appendChild(el('h3',null,'إنجازك في اللياقة'));
  var grid=el('div','grid2');
  [['جلسات منجزة',st.sessions],['تحديات منجزة',st.challenges],
   ['سلسلة أيام متتالية',st.streak],['مجموع الدقائق',st.minutes]].forEach(function(pair){
    var c=el('div','calcbox');c.style.margin='0';c.style.textAlign='center';
    var big=el('div',null,String(pair[1]));big.style.fontSize='24px';big.style.fontWeight='800';big.style.color='var(--accent-dark)';
    c.appendChild(big);c.appendChild(el('div','muted',pair[0]));grid.appendChild(c);
  });
  box.appendChild(grid);

  var ch=fitChallengeFor(today(),f.gender);
  var doneToday=f.challenges.filter(function(c){return c.date===today();})[0];
  box.appendChild(el('h3',null,'تحدي اليوم'));
  var cc=el('div','card phase');
  cc.appendChild(el('div','extitle',ch.ar));
  cc.appendChild(el('div','muted','هدف مستوى '+fitLevel(f.level,f.gender).label+': '+ch.target[li]+' • نحو '+ch.minutes[li]+' دقيقة'));
  cc.appendChild(el('div','muted','يتغير التحدي كل يوم بحسب التاريخ.'));
  if(doneToday){
    cc.appendChild(el('div','extitle','أنجزت تحدي اليوم ✓'));
    var undo=el('button','smallbtn danger','إلغاء تسجيل تحدي اليوم');
    undo.addEventListener('click',function(){
      if(!confirm('إلغاء تسجيل تحدي اليوم؟'))return;
      f.challenges=f.challenges.filter(function(c){return c.id!==doneToday.id;});
      save();renderFitness();toast('أُلغي تسجيل التحدي');
    });
    cc.appendChild(undo);
  }else{
    var doneBtn=el('button','bigbtn','أنجزت التحدي ✓');
    doneBtn.addEventListener('click',function(){
      f.challenges.push({id:'fc'+Date.now(),date:today(),challengeId:ch.id,gender:f.gender,level:f.level,minutes:ch.minutes[li]});
      save();renderFitness();toast('أحسنت، سُجّل تحدي اليوم ✓');
    });
    cc.appendChild(doneBtn);
  }
  box.appendChild(cc);

  box.appendChild(el('h3',null,'جلسات اللياقة في البيت'));
  fitRoutinesFor(f.gender).forEach(function(rt){
    var steps=fitBuildSteps(rt,f.level,f.gender);
    var mins=Math.max(1,Math.round(fitTotalSeconds(steps)/60));
    var c=el('div','card');
    c.appendChild(el('div','extitle',rt.name));
    c.appendChild(el('div','muted',rt.desc));
    c.appendChild(el('div','muted','نحو '+mins+' دقيقة • '+fitLevel(f.level,f.gender).rounds+(fitLevel(f.level,f.gender).rounds===1?' جولة واحدة':' جولات')+' • مستوى '+fitLevel(f.level,f.gender).label));
    rt.exercises.forEach(function(ex){
      c.appendChild(el('div','mealitem',ex.ar+' — '+ex.sec[li]+' ثانية'));
    });
    var start=el('button','bigbtn',f.timerEnabled?'ابدأ بالمؤقّت':'ابدأ يدوياً');
    start.addEventListener('click',function(){startFitSession(rt);});
    c.appendChild(start);
    box.appendChild(c);
  });

  var hist=f.sessions.slice().reverse().slice(0,5);
  if(hist.length){
    box.appendChild(el('h3',null,'آخر جلسات اللياقة'));
    hist.forEach(function(s){
      var c=el('div','card row');
      c.appendChild(el('div',null,(s.routineName||'جلسة لياقة')+' — '+s.date+' • '+s.minutes+' دقيقة • '+fitLevel(s.level,s.gender||f.gender).label));
      var del=el('button','smallbtn danger','حذف');
      del.addEventListener('click',function(){
        if(!confirm('حذف هذه الجلسة من سجل اللياقة؟'))return;
        f.sessions=f.sessions.filter(function(x){return x.id!==s.id;});
        save();renderFitness();toast('حُذفت الجلسة');
      });
      c.appendChild(del);box.appendChild(c);
    });
  }
}
function fitLeftSeconds(sess){
  if(sess.paused)return Math.max(0,Math.ceil(sess.pausedLeftMs/1000));
  return Math.max(0,Math.ceil((sess.stepEndsAt-Date.now())/1000));
}
function fitElapsedSeconds(sess){
  var ms=sess.activeMs+(sess.paused?0:Date.now()-sess.resumeStamp);
  return Math.max(0,Math.round(ms/1000));
}
function startFitSession(routine){
  unlockAudio(); /* inside the «ابدأ» tap, so the end-of-step beep can sound on iPhone */
  var f=state.fitness;
  var steps=fitBuildSteps(routine,f.level,f.gender);
  var now=Date.now();
  /* no navStack entry: the session is not a modal. Leaving the tab (or pressing
     back) keeps it running, and finishing never drags the user back here. */
  fitSession={routine:routine,level:f.level,gender:f.gender,steps:steps,idx:0,
    left:steps.length?steps[0].sec:0,paused:false,interval:null,elapsed:0,
    stepEndsAt:now+(steps.length?steps[0].sec:0)*1000,pausedLeftMs:0,
    activeMs:0,resumeStamp:now,checked:{},nodes:{}};
  renderFitSession();
  if(f.timerEnabled){
    fitSession.interval=setInterval(fitTick,1000);
  }
}
function fitTick(){
  if(!fitSession||fitSession.paused)return;
  var sess=fitSession,now=Date.now(),changed=false;
  /* real clock, not tick counting: if the screen was locked and ticks were
     throttled, jump straight to the step the clock says we are on */
  while(sess.idx<sess.steps.length&&sess.stepEndsAt<=now){
    sess.idx++;changed=true;
    if(sess.idx<sess.steps.length)sess.stepEndsAt+=sess.steps[sess.idx].sec*1000;
  }
  sess.elapsed=fitElapsedSeconds(sess);
  if(sess.idx>=sess.steps.length){
    if(changed){beep();if(navigator.vibrate)navigator.vibrate([200,100,200]);}
    finishFitSession();return;
  }
  sess.left=fitLeftSeconds(sess);
  if(changed){beep();if(navigator.vibrate)navigator.vibrate([200,100,200]);}
  drawFitTimer();
}
function drawFitTimer(){
  if(!fitSession||!fitSession.nodes.time)return;
  var s=fitSession.steps[fitSession.idx],n=fitSession.nodes;
  if(!s)return;
  n.label.textContent=s.label;
  n.how.textContent=s.how||'';
  fitSession.left=fitLeftSeconds(fitSession);
  n.time.textContent=fmtClock(fitSession.left);
  n.progress.textContent='الخطوة '+(fitSession.idx+1)+' من '+fitSession.steps.length+
    ' • الجولة '+s.round+' من '+fitLevel(fitSession.level,fitSession.gender).rounds+
    (fitSession.paused?' • متوقف مؤقتاً':'');
  var next=fitSession.steps[fitSession.idx+1];
  n.next.textContent=next?'التالي: '+next.label:'هذه الخطوة الأخيرة';
  n.pause.textContent=fitSession.paused?'استئناف':'إيقاف مؤقت';
}
function renderFitSession(){
  var box=$('tab-fitness');box.innerHTML='';
  var f=state.fitness,sess=fitSession;
  box.appendChild(el('h3',null,sess.routine.name+' — '+fitLevel(sess.level,sess.gender).label));
  if(f.timerEnabled){
    var c=el('div','card');
    var label=el('div','extitle');label.style.textAlign='center';label.style.fontSize='22px';
    var how=el('div','muted');how.style.textAlign='center';
    var time=el('div','fittime','0:00');
    var progress=el('div','muted');progress.style.textAlign='center';
    var next=el('div','muted');next.style.textAlign='center';
    c.appendChild(label);c.appendChild(how);c.appendChild(time);
    c.appendChild(progress);c.appendChild(next);
    var row=el('div','row');
    var pause=el('button','smallbtn','إيقاف مؤقت');pause.style.flex='1';
    pause.addEventListener('click',function(){
      var now=Date.now();
      if(sess.paused){
        sess.paused=false;sess.stepEndsAt=now+sess.pausedLeftMs;sess.resumeStamp=now;
      }else{
        sess.paused=true;sess.pausedLeftMs=Math.max(0,sess.stepEndsAt-now);
        sess.activeMs+=now-sess.resumeStamp;
      }
      drawFitTimer();
    });
    var skip=el('button','smallbtn','تخطي الخطوة');skip.style.flex='1';
    skip.addEventListener('click',function(){
      sess.idx++;
      if(sess.idx>=sess.steps.length){finishFitSession();return;}
      sess.left=sess.steps[sess.idx].sec;
      if(sess.paused)sess.pausedLeftMs=sess.left*1000;
      else sess.stepEndsAt=Date.now()+sess.left*1000;
      drawFitTimer();
    });
    row.appendChild(pause);row.appendChild(skip);c.appendChild(row);
    box.appendChild(c);
    sess.nodes={label:label,how:how,time:time,progress:progress,next:next,pause:pause};
    drawFitTimer();
  }else{
    box.appendChild(el('div','muted','أشّر إكمال كل تمرين، ثم اضغط «إنهاء الجلسة». الراحة بين التمارين بحسب شعورك.'));
    var work=sess.steps.filter(function(s){return s.type==='work';});
    var finish=el('button','bigbtn','إنهاء الجلسة وتسجيلها');
    function refreshFinish(){
      var all=work.every(function(s,i){return sess.checked[i];});
      finish.disabled=!all;
      finish.style.opacity=all?'1':'0.45';
    }
    work.forEach(function(s,i){
      var b=el('button','fitcheck'+(sess.checked[i]?' done':''));
      var mark=el('span','fitmark',sess.checked[i]?'✓':'○');
      var txt=el('span',null,s.label+' — '+s.sec+' ثانية'+(fitLevel(sess.level,sess.gender).rounds>1?' • الجولة '+s.round:''));
      b.appendChild(mark);b.appendChild(txt);
      b.addEventListener('click',function(){
        sess.checked[i]=!sess.checked[i];
        b.className='fitcheck'+(sess.checked[i]?' done':'');
        mark.textContent=sess.checked[i]?'✓':'○';
        refreshFinish();
      });
      box.appendChild(b);
      var how=el('div','muted',s.how);how.style.padding='0 6px 6px';
      box.appendChild(how);
    });
    finish.addEventListener('click',function(){finishFitSession();});
    box.appendChild(finish);
    refreshFinish();
  }
  var cancel=el('button','ghostbtn','إلغاء الجلسة من دون تسجيل');
  cancel.addEventListener('click',function(){
    if(!confirm('إلغاء الجلسة من دون تسجيلها؟'))return;
    fitStopInterval();fitSession=null;renderFitness();
  });
  box.appendChild(cancel);
}
function finishFitSession(){
  if(!fitSession)return;
  var sess=fitSession;
  fitStopInterval();
  /* cap at the routine length: a late tick after screen lock must not inflate minutes */
  var elapsed=Math.min(fitElapsedSeconds(sess),fitTotalSeconds(sess.steps));
  var minutes=state.fitness.timerEnabled?
    Math.max(1,Math.round(elapsed/60)):
    Math.max(1,Math.round(fitTotalSeconds(sess.steps)/60));
  state.fitness.sessions.push({id:'f'+Date.now(),date:today(),
    routineId:sess.routine.id,routineName:sess.routine.name,gender:sess.gender,level:sess.level,
    minutes:minutes,mode:state.fitness.timerEnabled?'timer':'manual'});
  save();
  fitSession=null;
  /* record only: never popNav here, so a timer ending while the user is on
     another tab does not drag them back, and no dead back-entry is left */
  if(currentTab==='fitness')renderFitness();
  toast('أحسنت، سُجّلت جلسة اللياقة ✓');
}
/*fitness-ui-end*/

/* ---------- progress ---------- */
function drawChart(canvas,points,label){
  var ctx=canvas.getContext('2d');var W=canvas.width,H=canvas.height;
  ctx.clearRect(0,0,W,H);
  if(points.length<2){ctx.fillStyle='#55708a';ctx.font='14px sans-serif';
    ctx.fillText('سجّل مرتين على الأقل ليظهر الرسم البياني',10,H/2);return;}
  var vals=points.map(function(p){return p.v;});
  var min=Math.min.apply(null,vals),max=Math.max.apply(null,vals);
  if(max===min){max+=1;min-=1;}
  var pad=28;
  ctx.strokeStyle='#d5e1ee';ctx.beginPath();
  ctx.moveTo(pad,10);ctx.lineTo(pad,H-pad);ctx.lineTo(W-10,H-pad);ctx.stroke();
  ctx.strokeStyle='#2470b3';ctx.lineWidth=2.5;ctx.beginPath();
  points.forEach(function(p,i){
    var x=pad+(W-pad-16)*i/(points.length-1);
    var y=10+(H-pad-20)*(1-(p.v-min)/(max-min));
    if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);});
  ctx.stroke();
  ctx.fillStyle='#2470b3';
  points.forEach(function(p,i){
    var x=pad+(W-pad-16)*i/(points.length-1);
    var y=10+(H-pad-20)*(1-(p.v-min)/(max-min));
    ctx.beginPath();ctx.arc(x,y,3.5,0,7);ctx.fill();});
  ctx.fillStyle='#16324a';ctx.font='13px sans-serif';
  ctx.fillText(label+' — أعلى '+max+' ، آخر '+vals[vals.length-1],pad,18);
}

/* ---------- phase form + calorie calculation ---------- */
var ACTIVITIES=[
 {id:'light',label:'خفيف',factor:1.375,desc:'تمرين خفيف من يوم إلى 3 أيام أسبوعياً'},
 {id:'moderate',label:'متوسط',factor:1.55,desc:'تمرين متوسط من 3 إلى 5 أيام أسبوعياً'},
 {id:'high',label:'عالٍ',factor:1.725,desc:'تمرين قوي من 6 إلى 7 أيام أسبوعياً'},
 {id:'athlete',label:'رياضي جداً',factor:1.9,desc:'تمرين مرتين يومياً أو عمل بدني شاق'}
];
function calcPhaseTargets(o){
  var bmr=10*o.weight+6.25*o.height-5*o.age+(o.sex==='female'?-161:5);
  var act=ACTIVITIES.filter(function(a){return a.id===o.activity;})[0]||ACTIVITIES[1];
  var tdee=bmr*act.factor;
  var adj=o.type==='cut'?-500:300;
  var minCal=o.sex==='female'?1200:1500;
  var cal=Math.max(minCal,Math.round((tdee+adj)/10)*10);
  var protein=Math.round(o.weight*(o.type==='cut'?2:1.8));
  return {bmr:Math.round(bmr),tdee:Math.round(tdee),cal:cal,protein:protein,adj:adj,minCal:minCal};
}
function openPhaseForm(existing){
  var sheet=openSheet();sheet.innerHTML='';
  var calc=(existing&&existing.calc)||{};
  var lastBw=state.bodyWeights[state.bodyWeights.length-1];
  var vals={
    type:existing?existing.type:'cut',
    sex:calc.sex||'male',
    age:calc.age||'',
    height:calc.height||'',
    weight:calc.weight||(lastBw?lastBw.w:''),
    activity:calc.activity||'moderate'
  };
  var manualCal=false,manualProtein=false;
  sheet.appendChild(el('h3',null,existing?'تعديل الفترة':'فترة جديدة'));
  sheet.appendChild(el('div','muted','اختر نوع الفترة وأدخل بياناتك، وسيُحسب هدف السعرات والبروتين تلقائياً. يمكنك تعديل الهدفين قبل الحفظ.'));

  function field(labelText,node){
    var f=el('div','field');f.appendChild(el('label',null,labelText));f.appendChild(node);sheet.appendChild(f);return f;
  }
  function seg(options,get,set){
    var wrap=el('div','seg');
    options.forEach(function(o){
      var b=el('button','segbtn'+(get()===o.id?' on':''),o.label);b.type='button';
      b.addEventListener('click',function(){set(o.id);
        wrap.querySelectorAll('.segbtn').forEach(function(x){x.classList.remove('on');});
        b.classList.add('on');recalc();});
      wrap.appendChild(b);});
    return wrap;
  }
  function numInput(value,placeholder){
    var i=el('input');i.type='number';i.inputMode='decimal';i.min='0';i.value=value;i.placeholder=placeholder;return i;
  }

  field('نوع الفترة',seg([{id:'cut',label:'تنشيف'},{id:'bulk',label:'تضخيم'}],
    function(){return vals.type;},function(v){vals.type=v;}));
  field('الجنس',seg([{id:'male',label:'ذكر'},{id:'female',label:'أنثى'}],
    function(){return vals.sex;},function(v){vals.sex=v;}));

  var ageIn=numInput(vals.age,'مثال: 25');
  var heightIn=numInput(vals.height,'مثال: 175');
  var weightIn=numInput(vals.weight,'مثال: 70');
  var g1=el('div','grid2');
  var fAge=el('div','field');fAge.appendChild(el('label',null,'العمر (سنة)'));fAge.appendChild(ageIn);
  var fHeight=el('div','field');fHeight.appendChild(el('label',null,'الطول (سم)'));fHeight.appendChild(heightIn);
  g1.appendChild(fAge);g1.appendChild(fHeight);sheet.appendChild(g1);
  field('وزن الجسم الحالي (كغ)',weightIn);

  var actWrap=el('div','actgrid');
  ACTIVITIES.forEach(function(a){
    var b=el('button','actbtn'+(vals.activity===a.id?' on':''));b.type='button';
    b.appendChild(el('b',null,a.label));b.appendChild(el('span',null,a.desc));
    b.addEventListener('click',function(){vals.activity=a.id;
      actWrap.querySelectorAll('.actbtn').forEach(function(x){x.classList.remove('on');});
      b.classList.add('on');recalc();});
    actWrap.appendChild(b);});
  field('مستوى النشاط',actWrap);

  var calcBox=el('div','calcbox');sheet.appendChild(calcBox);
  var calIn=numInput(existing?existing.cal:'','سعرة');
  var proteinIn=numInput(existing?existing.protein:'','غرام');
  var g2=el('div','grid2');
  var fCal=el('div','field');fCal.appendChild(el('label',null,'هدف السعرات اليومي'));fCal.appendChild(calIn);
  var fPro=el('div','field');fPro.appendChild(el('label',null,'هدف البروتين (غرام)'));fPro.appendChild(proteinIn);
  g2.appendChild(fCal);g2.appendChild(fPro);sheet.appendChild(g2);
  calIn.addEventListener('input',function(){manualCal=true;});
  proteinIn.addEventListener('input',function(){manualProtein=true;});

  function readVals(){
    vals.age=parseFloat(ageIn.value)||0;
    vals.height=parseFloat(heightIn.value)||0;
    vals.weight=parseFloat(weightIn.value)||0;
    return vals;
  }
  function validCalc(v){return v.age>=10&&v.age<=100&&v.height>=100&&v.height<=250&&v.weight>=30&&v.weight<=300;}
  function recalc(force){
    var v=readVals();
    if(!validCalc(v)){
      calcBox.textContent='أدخل العمر والطول والوزن ليظهر الحساب التلقائي هنا.';
      return null;
    }
    var r=calcPhaseTargets(v);
    if(force||!manualCal)calIn.value=r.cal;
    if(force||!manualProtein)proteinIn.value=r.protein;
    calcBox.innerHTML='';
    calcBox.appendChild(el('div',null,'كيف حُسب الهدف؟'));
    var lines=[
      'معدل الحرق الأساسي: نحو '+r.bmr+' سعرة يومياً.',
      'احتياجك اليومي مع النشاط: نحو '+r.tdee+' سعرة.',
      v.type==='cut'?'للتنشيف: الاحتياج ناقص نحو 500 سعرة.':'للتضخيم: الاحتياج زائد نحو 300 سعرة.',
      'الهدف المحسوب: '+r.cal+' سعرة و'+r.protein+' غرام بروتين يومياً.'
    ];
    lines.forEach(function(t){calcBox.appendChild(el('div',null,t));});
    return r;
  }
  [ageIn,heightIn,weightIn].forEach(function(i){i.addEventListener('input',function(){recalc();});});
  var recalcBtn=el('button','ghostbtn','إعادة حساب الهدفين تلقائياً');
  recalcBtn.addEventListener('click',function(){manualCal=false;manualProtein=false;
    if(recalc(true))toast('تمت إعادة الحساب');else toast('أدخل العمر والطول والوزن أولاً');});
  sheet.appendChild(recalcBtn);

  var saveBtn=el('button','bigbtn',existing?'حفظ تعديل الفترة':'بدء الفترة');
  saveBtn.addEventListener('click',function(){
    var v=readVals();
    if(!validCalc(v)){toast('تحقق من العمر والطول والوزن');return;}
    var r=calcPhaseTargets(v);
    var cal=parseInt(calIn.value)||0;
    var protein=parseInt(proteinIn.value)||0;
    if(cal<r.minCal||cal>10000){toast('هدف السعرات يجب ألا يقل عن '+r.minCal);return;}
    if(protein<30||protein>500){toast('تحقق من هدف البروتين');return;}
    var data={type:v.type,cal:cal,protein:protein,
      calc:{sex:v.sex,age:v.age,height:v.height,weight:v.weight,activity:v.activity,bmr:r.bmr,tdee:r.tdee}};
    if(existing){Object.assign(existing,data);}
    else{
      var p=Object.assign({id:'ph'+Date.now(),start:today()},data);
      state.phases.push(p);state.activePhaseId=p.id;
    }
    save();
    popNav(function(){renderProgress();toast(existing?'تم حفظ تعديل الفترة ✓':'بدأت الفترة ✓');});
  });
  sheet.appendChild(saveBtn);
  var close=el('button','ghostbtn','إلغاء');
  close.addEventListener('click',function(){popNav();});
  sheet.appendChild(close);
  recalc();
}

/* ---------- nutrition plan (pure generation between markers for testing) ---------- */
/* nutrition-plan:start */
// القيم لكل 100غ تقريبية: [الاسم, سعرة, بروتين, غرامات وحدة البيت, وحدة البيت, خطوة التقريب]
var FOODS={
 egg:['بيض مسلوق',143,13,50,'بيضة',25,200], cheese:['جبنة بيضاء',260,17,30,'قطعة',10,150],
 labneh:['لبنة',140,10,30,'ملعقة كبيرة',10,250], foul:['فول مطبوخ',110,8,180,'كوب',10,450],
 hummus:['حمص',166,8,15,'ملعقة كبيرة',10,300], yogurt:['لبن زبادي',63,3.5,170,'علبة',10,350],
 milk:['حليب',61,3.2,240,'كوب',10,450], chicken:['صدر دجاج مطبوخ',165,31,120,'قطعة صدر صغيرة',5,220],
 tuna:['تونة مصفاة',132,28,100,'علبة صغيرة',5,200], sardine:['سردين',208,25,90,'علبة',5,200],
 beef:['لحم بقري مطبوخ',250,26,120,'قطعة',5,220], lentils:['عدس مطبوخ',116,9,180,'كوب',10,550],
 bread:['خبز',275,9,60,'رغيف صغير',15], oats:['شوفان',389,17,80,'كوب جاف',5],
 rice:['أرز مطبوخ',130,2.7,180,'كوب مطبوخ',5], bulgur:['برغل مطبوخ',83,3.1,180,'كوب مطبوخ',5],
 potato:['بطاطا مسلوقة أو مشوية',77,2,150,'حبة متوسطة',10], pasta:['معكرونة مطبوخة',158,5.8,180,'كوب مطبوخ',5],
 dates:['تمر',282,2.5,8,'حبة تمر',8], peanuts:['فول سوداني',567,26,30,'حفنة صغيرة',5,70],
 banana:['موز',89,1.1,120,'حبة',10], apple:['تفاح',52,0.3,150,'حبة',10],
 veg:['خضار وسلطة',20,1,150,'صحن سلطة',10], oil:['زيت زيتون',884,0,5,'ملعقة صغيرة',5],
 tahini:['طحينة',595,17,15,'ملعقة كبيرة',5], olives:['زيتون',115,0.8,15,'ملعقة كبيرة',5]
};
// كل وجبة: مصدر بروتين + مصدر طاقة/كربوهيدرات + إضافات، وتُحل الكميات لتصل لهدف الوجبة
var MEAL_OPTIONS={
 economy:{
  breakfast:[
   {name:'بيض وخبز وخضار ولبن',p:'egg',c:'bread',x:[['veg',150],['oil',5],['yogurt',100]]},
   {name:'فول وبيض وخبز وطحينة',p:'foul',c:'bread',x:[['veg',150],['tahini',10],['egg',100]]},
   {name:'جبنة بيضاء وبيض وخبز وخضار',p:'cheese',c:'bread',x:[['veg',150],['olives',15],['egg',100]]}],
  lunch:[
   {name:'دجاج وأرز وسلطة',p:'chicken',c:'rice',x:[['veg',150],['oil',5]]},
   {name:'تونة وبرغل وسلطة',p:'tuna',c:'bulgur',x:[['veg',150],['oil',5]]},
   {name:'مجدرة عدس وأرز ولبن وسلطة',p:'lentils',c:'rice',x:[['veg',150],['oil',10],['yogurt',170]]}],
  dinner:[
   {name:'سردين وخبز وخضار',p:'sardine',c:'bread',x:[['veg',150]]},
   {name:'بيض وبطاطا وخضار',p:'egg',c:'potato',x:[['veg',150],['oil',5]]},
   {name:'حمص وبيض وخبز وخضار',p:'hummus',c:'bread',x:[['veg',150],['oil',5],['egg',100]]}],
  snack:[
   {name:'حليب وشوفان وتمر',p:'milk',c:'oats',x:[['dates',24]]},
   {name:'لبن زبادي وشوفان',p:'yogurt',c:'oats',x:[]},
   {name:'فول سوداني وموز',p:'peanuts',c:'banana',x:[]}]},
 normal:{
  breakfast:[
   {name:'لبنة وبيض وخبز وزيتون وخضار',p:'labneh',c:'bread',x:[['veg',150],['olives',15],['egg',50]]},
   {name:'بيض وشوفان وحليب',p:'egg',c:'oats',x:[['milk',150],['banana',60]]},
   {name:'جبنة بيضاء وبيض وخبز وخضار',p:'cheese',c:'bread',x:[['veg',150],['oil',5],['egg',100]]}],
  lunch:[
   {name:'لحم وأرز وسلطة',p:'beef',c:'rice',x:[['veg',150],['oil',5]]},
   {name:'دجاج وبطاطا وسلطة',p:'chicken',c:'potato',x:[['veg',150],['oil',5]]},
   {name:'تونة ومعكرونة وسلطة',p:'tuna',c:'pasta',x:[['veg',150],['oil',5]]}],
  dinner:[
   {name:'تونة وخبز وخضار',p:'tuna',c:'bread',x:[['veg',150],['oil',5]]},
   {name:'دجاج وبرغل وسلطة',p:'chicken',c:'bulgur',x:[['veg',150]]},
   {name:'لبنة وبيض وخبز وخضار وزيتون',p:'labneh',c:'bread',x:[['veg',150],['olives',15],['egg',50]]}],
  snack:[
   {name:'لبن زبادي وشوفان وتمر',p:'yogurt',c:'oats',x:[['dates',24]]},
   {name:'حليب وشوفان وموز',p:'milk',c:'oats',x:[['banana',60]]},
   {name:'فول سوداني وتمر وحليب',p:'peanuts',c:'dates',x:[['milk',150]]}]}
};
function mealSlots(phase){
  var n;
  if(phase.type==='cut')n=phase.cal<=1750?3:(phase.cal<=2450?4:5);
  else n=phase.cal<=2550?4:5;
  if(n===3)return[
    {id:'breakfast',label:'الفطور',frac:0.30,pfrac:0.27},
    {id:'lunch',label:'الغداء',frac:0.40,pfrac:0.42},
    {id:'dinner',label:'العشاء',frac:0.30,pfrac:0.31}];
  if(n===4)return[
    {id:'breakfast',label:'الفطور',frac:0.25,pfrac:0.24},
    {id:'lunch',label:'الغداء',frac:0.35,pfrac:0.38},
    {id:'snack',label:'وجبة خفيفة',frac:0.10,pfrac:0.06},
    {id:'dinner',label:'العشاء',frac:0.30,pfrac:0.32}];
  return[
    {id:'breakfast',label:'الفطور',frac:0.22,pfrac:0.20},
    {id:'snack',label:'وجبة خفيفة أولى',frac:0.08,pfrac:0.05},
    {id:'lunch',label:'الغداء',frac:0.32,pfrac:0.36},
    {id:'snack2',label:'وجبة خفيفة ثانية',frac:0.10,pfrac:0.07},
    {id:'dinner',label:'العشاء',frac:0.28,pfrac:0.32}];
}
function roundStep(v,step){return Math.max(step,Math.round(v/step)*step);}
function foodItem(key,grams){
  var f=FOODS[key];
  return {key:key,name:f[0],grams:grams,cal:grams*f[1]/100,protein:grams*f[2]/100,
    home:Math.round((grams/f[3])*4)/4,homeUnit:f[4]};
}
function buildMeal(option,calTarget,proTarget){
  var scale=Math.max(0.6,Math.min(1.5,calTarget/500));
  var items=[],xCal=0,xPro=0;
  (option.x||[]).forEach(function(x){
    var g=roundStep(x[1]*scale,FOODS[x[0]][5]);
    var it=foodItem(x[0],g);items.push(it);xCal+=it.cal;xPro+=it.protein;});
  var C=Math.max(80,calTarget-xCal),P=Math.max(3,proTarget-xPro);
  var pf=FOODS[option.p],cf=FOODS[option.c];
  var a=pf[1]/100,b=cf[1]/100,c=pf[2]/100,d=cf[2]/100;
  var det=a*d-b*c,x,y;
  if(Math.abs(det)<0.0001){x=P/c;y=Math.max(0,(C-a*x)/b);}
  else{x=(d*C-b*P)/det;y=(a*P-c*C)/det;}
  if(y<0){y=0;x=C/a;}
  if(x<20){x=20;y=Math.max(0,(C-a*x)/b);}
  var minX=option.p==='peanuts'?20:((option.p==='milk'||option.p==='yogurt')?100:50);
  var minY=(option.c==='dates'||option.c==='banana'||option.c==='apple')?40:30;
  if(x<minX){x=minX;y=Math.max(0,(C-a*x)/b);}
  if(y<minY){y=minY;x=Math.max(minX,(C-b*y)/a);}
  if(pf[6])x=Math.min(pf[6],x);
  if(y<minY||x>=(pf[6]||650))y=Math.max(minY,(C-a*x)/b);
  x=Math.min(650,x);y=Math.min(800,y);
  var pItem=foodItem(option.p,roundStep(x,pf[5]));
  var all=[pItem];
  if(y>=10)all.push(foodItem(option.c,roundStep(y,cf[5])));
  all=all.concat(items);
  var cal=0,pro=0;
  all.forEach(function(it){cal+=it.cal;pro+=it.protein;});
  return {name:option.name,items:all,cal:Math.round(cal),protein:Math.round(pro)};
}
function buildMealPlan(phase,budget,choices){
  choices=choices||{};
  var slots=mealSlots(phase);
  var meals=slots.map(function(s){
    var opts=MEAL_OPTIONS[budget][s.id==='snack2'?'snack':s.id];
    var defIdx=s.id==='snack2'?1:0;
    var idx=(((choices[s.id]==null?defIdx:choices[s.id]))%opts.length+opts.length)%opts.length;
    var meal=buildMeal(opts[idx],phase.cal*s.frac,phase.protein*(s.pfrac||s.frac));
    meal.slot=s.id;meal.label=s.label;meal.optionIndex=idx;meal.optionCount=opts.length;
    meal.alternatives=opts.map(function(o){return o.name;});
    return meal;});
  var cal=0,pro=0;
  meals.forEach(function(m){cal+=m.cal;pro+=m.protein;});
  if(pro<phase.protein*0.92){
    var deficit=phase.protein-pro;
    var eggG=Math.min(150,roundStep(deficit/0.13,25));
    var dinner=meals[meals.length-1];
    var eggItem=null;
    dinner.items.forEach(function(it){if(it.key==='egg')eggItem=it;});
    if(eggItem){eggItem.grams+=eggG;var upd=foodItem('egg',eggItem.grams);
      eggItem.cal=upd.cal;eggItem.protein=upd.protein;eggItem.home=upd.home;}
    else dinner.items.push(foodItem('egg',eggG));
    var addCal=eggG*FOODS.egg[1]/100;
    var carbItems=[];
    meals.forEach(function(m){m.items.forEach(function(it){
      if(['bread','rice','bulgur','potato','pasta','oats'].indexOf(it.key)>-1)carbItems.push(it);});});
    carbItems.sort(function(x,y){return y.cal-x.cal;});
    carbItems.forEach(function(it){
      if(addCal<=0||it.grams<=15)return;
      var cutG=Math.min(it.grams-15,addCal/(FOODS[it.key][1]/100));
      it.grams=Math.max(15,Math.round((it.grams-cutG)/5)*5);
      var cu=foodItem(it.key,it.grams);
      addCal-=(it.cal-cu.cal);
      it.cal=cu.cal;it.protein=cu.protein;it.home=cu.home;});
    cal=0;pro=0;
    meals.forEach(function(m){m.cal=0;m.protein=0;
      m.items.forEach(function(it){m.cal+=it.cal;m.protein+=it.protein;});
      m.cal=Math.round(m.cal);m.protein=Math.round(m.protein);
      cal+=m.cal;pro+=m.protein;});
  }
  return {meals:meals,cal:cal,protein:pro,mealCount:meals.length};
}
/* nutrition-plan:end */
function activePhase(){return state.phases.filter(function(p){return p.id===state.activePhaseId;})[0]||null;}
function fmtHome(n){return (Math.round(n*100)/100).toString().replace(/\.?0+$/,'');}
function renderNutrition(box){
  var nutritionTitle=el('h3',null,'خطة التغذية المقترحة');
  nutritionTitle.id='nutrition-plan';
  box.appendChild(nutritionTitle);
  var phase=activePhase();
  if(!phase){
    box.appendChild(el('div','muted','أنشئ فترة تنشيف أو تضخيم أولاً، وستظهر هنا وجبات مقترحة تناسب هدف السعرات والبروتين.'));
    return;
  }
  if(!phase.mealPlan)phase.mealPlan={budget:'economy',choices:{}};
  if(!phase.mealPlan.choices)phase.mealPlan.choices={};
  var budget=phase.mealPlan.budget==='normal'?'normal':'economy';
  var plan=buildMealPlan(phase,budget,phase.mealPlan.choices);
  var head=el('div','card phase');
  head.appendChild(el('div','extitle','وجبات اليوم — '+(phase.type==='cut'?'تنشيف':'تضخيم')));
  head.appendChild(el('div','muted','عدد الوجبات '+plan.mealCount+'، اختير تلقائياً حسب نوع الفترة وهدف السعرات: '+
    (phase.type==='cut'?'وجبات أقل وأكثر إشباعاً وبروتيناً في التنشيف.':'وجبات ووجبات خفيفة أكثر في التضخيم لتسهيل الوصول للسعرات.')));
  var segWrap=el('div','seg');
  [{id:'economy',label:'خطة اقتصادية'},{id:'normal',label:'خطة عادية'}].forEach(function(o){
    var b=el('button','segbtn'+(budget===o.id?' on':''),o.label);b.type='button';
    b.addEventListener('click',function(){
      phase.mealPlan.budget=o.id;save();renderProgress();
      toast(o.id==='economy'?'تم اختيار الخطة الاقتصادية':'تم اختيار الخطة العادية');});
    segWrap.appendChild(b);});
  head.appendChild(segWrap);
  head.appendChild(el('div','calcbox','مجموع الخطة: نحو '+plan.cal+' سعرة و'+plan.protein+' غرام بروتين، مقابل هدفك '+
    phase.cal+' سعرة و'+phase.protein+' غرام بروتين.'));
  head.appendChild(el('div','muted','القيم الغذائية والكميات تقديرية وتقريبية، وليست استشارة طبية. عدّل الكميات حسب جوعك وتوفر الطعام، وراجع مختصاً عند وجود حالة صحية.'));
  box.appendChild(head);
  plan.meals.forEach(function(meal){
    var c=el('div','card');
    var row=el('div','row');
    row.appendChild(el('div','extitle',meal.label+': '+meal.name));
    row.appendChild(el('div','prbadge',meal.cal+' سعرة • '+meal.protein+'غ بروتين'));
    c.appendChild(row);
    meal.items.forEach(function(it){
      c.appendChild(el('div','mealitem',it.name+': '+it.grams+'غ (≈ '+fmtHome(it.home)+' '+it.homeUnit+')'));});
    c.appendChild(el('div','muted','البديل '+(meal.optionIndex+1)+' من '+meal.optionCount+': '+meal.alternatives.join('، ')));
    var swap=el('button','ghostbtn','تبديل البديل');
    swap.addEventListener('click',function(){
      phase.mealPlan.choices[meal.slot]=(meal.optionIndex+1)%meal.optionCount;
      save();renderProgress();toast('تم تبديل بديل '+meal.label);});
    c.appendChild(swap);
    box.appendChild(c);});
}

function renderProgress(){
  var box=$('tab-progress');box.innerHTML='';
  box.appendChild(el('h3',null,'إحصائياتك الأسبوعية'));
  var ws=weeklyStats();
  var sc=el('div','card');
  sc.appendChild(el('div','extitle','هذا الأسبوع (من '+ws.start+')'));
  sc.appendChild(el('div','muted','جلسات: '+ws.cur.sessions+' (الأسبوع الماضي: '+ws.prev.sessions+') • أيام تمرين: '+ws.cur.days));
  sc.appendChild(el('div','muted','مجموع الجولات: '+ws.cur.sets+' • الحجم الكلي: '+ws.cur.volume+' كغ (الأسبوع الماضي: '+ws.prev.volume+' كغ)'));
  sc.appendChild(el('div','muted','أيام متتالية فيها تمرين: '+ws.streak));
  if(ws.best)sc.appendChild(el('div','calcbox','أقوى تقدم هذا الأسبوع: '+exName(ws.best.exId).split(' •')[0]+' من '+ws.best.from+' إلى '+ws.best.to+' كغ (+'+ws.best.gain+')'));
  else sc.appendChild(el('div','muted','أقوى تقدم: سجّل جلسات هذا الأسبوع ليظهر هنا أكبر تقدّم حققته.'));
  var shareW=el('button','ghostbtn','مشاركة إحصائيات الأسبوع');
  shareW.addEventListener('click',function(){
    shareCard('إحصائيات الأسبوع',[
      'جلسات: '+ws.cur.sessions+' • جولات: '+ws.cur.sets,
      'الحجم الكلي: '+ws.cur.volume+' كغ',
      ws.best?('أقوى تقدم: '+exName(ws.best.exId).split(' •')[0]+' +'+ws.best.gain+' كغ'):'أيام متتالية: '+ws.streak
    ]);});
  sc.appendChild(shareW);
  box.appendChild(sc);
  box.appendChild(el('h3',null,'وزن الجسم'));
  var bwCard=el('div','card');
  var bwCanvas=el('canvas','chart');bwCanvas.width=640;bwCanvas.height=220;
  bwCard.appendChild(bwCanvas);
  var r=el('div','setrow bwrow');
  var wIn=el('input');wIn.type='number';wIn.inputMode='decimal';wIn.placeholder='وزن جسمك اليوم (كغ)';
  var wBtn=el('button','smallbtn','سجّل');
  wBtn.addEventListener('click',function(){
    var w=parseFloat(wIn.value);if(!w)return;
    state.bodyWeights=state.bodyWeights.filter(function(x){return x.date!==today();});
    state.bodyWeights.push({date:today(),w:w});
    state.bodyWeights.sort(function(a,b){return a.date<b.date?-1:1;});
    save();renderProgress();toast('تم حفظ وزن جسمك ✓');});
  r.appendChild(wIn);r.appendChild(wBtn);bwCard.appendChild(r);
  box.appendChild(bwCard);
  drawChart(bwCanvas,state.bodyWeights.map(function(x){return {v:x.w};}),'وزن الجسم كغ');
  state.bodyWeights.slice().reverse().slice(0,10).forEach(function(bw){
    var br=el('div','card row');
    br.appendChild(el('div',null,bw.w+' كغ — '+bw.date));
    var delB=el('button','smallbtn danger','حذف');
    delB.addEventListener('click',function(){
      if(!confirm('حذف تسجيل وزن '+bw.w+' كغ بتاريخ '+bw.date+'؟'))return;
      state.bodyWeights=state.bodyWeights.filter(function(x){return x.date!==bw.date;});
      save();renderProgress();toast('تم حذف التسجيل');});
    br.appendChild(delB);box.appendChild(br);});

  box.appendChild(el('h3',null,'فترات التنشيف والتضخيم'));
  state.phases.forEach(function(p){
    var c=el('div','card row');
    c.appendChild(el('div',null,(p.type==='cut'?'تنشيف':'تضخيم')+' — من '+p.start+
      ' • '+p.cal+' سعرة • '+p.protein+'غ بروتين'+(p.id===state.activePhaseId?' ✓ الحالية':'')));
    if(p.id!==state.activePhaseId){
      var act=el('button','smallbtn','تفعيل');
      act.addEventListener('click',function(){state.activePhaseId=p.id;save();renderProgress();});
      c.appendChild(act);}
    var editPh=el('button','smallbtn','تعديل الفترة');
    editPh.addEventListener('click',function(){openPhaseForm(p);});
    c.appendChild(editPh);
    var delPh=el('button','smallbtn danger','حذف الفترة');
    delPh.addEventListener('click',function(){
      if(!confirm('حذف فترة '+(p.type==='cut'?'التنشيف':'التضخيم')+' من '+p.start+'؟'))return;
      state.phases=state.phases.filter(function(x){return x.id!==p.id;});
      if(state.activePhaseId===p.id)state.activePhaseId=state.phases.length?state.phases[state.phases.length-1].id:null;
      save();renderProgress();toast('تم حذف الفترة');});
    c.appendChild(delPh);
    box.appendChild(c);});
  var newPhase=el('button','bigbtn','+ فترة جديدة');
  newPhase.addEventListener('click',function(){openPhaseForm(null);});
  box.appendChild(newPhase);
  renderNutrition(box);

  box.appendChild(el('h3',null,'تقدم التمارين وأرقامك القياسية'));
  var trained={};
  state.sessions.forEach(function(s){s.entries.forEach(function(e){trained[e.exId]=true;});});
  var ids=Object.keys(trained);
  if(!ids.length)box.appendChild(el('div','muted','لم تسجّل أي جلسة تدريبية بعد. ابدأ جلستك الأولى من الصفحة الرئيسية.'));
  ids.forEach(function(id){
    var c=el('div','card');
    var head=el('div','row');
    head.appendChild(el('div','extitle',exName(id)));
    head.appendChild(el('div','prbadge','PR '+prOf(id)+' كغ'));
    c.appendChild(head);
    var canvas=el('canvas','chart');canvas.width=640;canvas.height=200;
    c.appendChild(canvas);
    var shB=el('button','smallbtn','مشاركة التقدم');
    (function(eid){shB.addEventListener('click',function(){shareExerciseProgress(eid);});})(id);
    c.appendChild(shB);
    box.appendChild(c);
    var pts=[];
    state.sessions.forEach(function(s){s.entries.forEach(function(e){
      if(e.exId===id)pts.push({v:Math.max.apply(null,e.sets.map(function(x){return x.w;}))});});});
    drawChart(canvas,pts,'أعلى وزن كغ');});
}

/* ---------- settings ---------- */
function renderSettings(){
  var box=$('tab-settings');box.innerHTML='';
  box.appendChild(el('h3',null,'الإعدادات'));
  var info=el('div','card');
  info.appendChild(el('div',null,'Alforsan v2.6'));
  info.appendChild(el('div','muted','بياناتك محفوظة على جهازك فقط، من دون حساب. احتفظ بنسخة احتياطية دورياً حتى لا تضيع بياناتك إذا غيّرت هاتفك.'));
  info.appendChild(el('div','muted','جلسات مسجلة: '+state.sessions.length+' • جداول: '+state.programs.length));
  box.appendChild(info);
  var exp=el('button','bigbtn','تصدير نسخة احتياطية');
  exp.addEventListener('click',function(){
    var blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'});
    var a=document.createElement('a');a.href=URL.createObjectURL(blob);
    a.download='alfursan-gym-backup.json';a.click();});
  box.appendChild(exp);
  var imp=el('button','ghostbtn','استيراد نسخة احتياطية');
  var file=el('input');file.type='file';file.accept='application/json';file.hidden=true;
  imp.addEventListener('click',function(){file.click();});
  file.addEventListener('change',function(){
    var f=file.files[0];if(!f)return;
    f.text().then(function(t){
      try{var data=JSON.parse(t);
        if(!data.sessions)throw new Error('bad');
        state=Object.assign({customExercises:[],programs:[],activeProgramId:null,
          sessions:[],bodyWeights:[],phases:[],activePhaseId:null,
          fitness:{gender:null,level:'beginner',timerEnabled:true,sessions:[],challenges:[]},
          settings:{restEnabled:true,restSeconds:90,reminders:{enabled:false,days:[],time:'17:00',lastNotified:''}}},data);
        state.fitness=normalizeFitness(data.fitness);
        state.settings=Object.assign({restEnabled:true,restSeconds:90,reminders:{enabled:false,days:[],time:'17:00',lastNotified:''}},data.settings||{});
        state.settings.reminders=Object.assign({enabled:false,days:[],time:'17:00',lastNotified:''},(data.settings||{}).reminders||{});
        save();toast('تم الاستيراد ✓');
        showTab('home');
        checkReminder(); /* imported settings may enable a due reminder; adds no handlers */
      }catch(e){toast('الملف غير صالح');}});});
  box.appendChild(imp);box.appendChild(file);
  box.appendChild(el('h3',null,'مؤقّت الراحة بين الجولات'));
  var restCard=el('div','card');
  var tog=el('button','ghostbtn',state.settings.restEnabled?'المؤقّت التلقائي: مفعّل (اضغط للإيقاف)':'المؤقّت التلقائي: متوقف (اضغط للتفعيل)');
  tog.addEventListener('click',function(){state.settings.restEnabled=!state.settings.restEnabled;save();renderSettings();});
  restCard.appendChild(tog);
  restCard.appendChild(el('div','muted','يبدأ تلقائياً عند إضافة جولة جديدة بعد جولة مسجلة، مع تنبيه صوتي واهتزاز عند انتهاء الراحة. اختر مدة الراحة:'));
  var segR=el('div','seg');segR.style.gridTemplateColumns='repeat(4,1fr)';
  [60,90,120,180].forEach(function(sec){
    var b=el('button','segbtn'+(state.settings.restSeconds===sec?' on':''),sec+' ثانية');
    b.addEventListener('click',function(){state.settings.restSeconds=sec;save();renderSettings();});
    segR.appendChild(b);});
  restCard.appendChild(segR);
  var custom=el('div','setrow bwrow');
  var secIn=el('input');secIn.type='number';secIn.inputMode='numeric';secIn.placeholder='مدة مخصصة بالثواني';
  var secBtn=el('button','smallbtn','حفظ المدة');
  secBtn.addEventListener('click',function(){var v=parseInt(secIn.value);
    if(v>=10&&v<=1800){state.settings.restSeconds=v;save();renderSettings();toast('تم حفظ مدة الراحة ✓');}
    else toast('أدخل مدة بين 10 و1800 ثانية');});
  custom.appendChild(secIn);custom.appendChild(secBtn);restCard.appendChild(custom);
  box.appendChild(restCard);
  box.appendChild(el('h3',null,'تذكير بأيام التمرين'));
  var remCard=el('div','card');
  var rem=state.settings.reminders;
  var remTog=el('button','ghostbtn',rem.enabled?'التذكير: مفعّل (اضغط للإيقاف)':'التذكير: متوقف (اضغط للتفعيل)');
  remTog.addEventListener('click',function(){
    rem.enabled=!rem.enabled;save();
    if(rem.enabled&&'Notification' in window&&Notification.permission==='default'){
      Notification.requestPermission().then(function(){renderSettings();});
    }else renderSettings();
  });
  remCard.appendChild(remTog);
  remCard.appendChild(el('div','muted','اختر أيام تمرينك ووقت التذكير:'));
  var dayWrap=el('div','seg');dayWrap.style.gridTemplateColumns='repeat(4,1fr)';
  WEEKDAYS.forEach(function(d){
    var b=el('button','segbtn'+(rem.days.indexOf(d.id)>-1?' on':''),d.label);
    b.addEventListener('click',function(){
      var i=rem.days.indexOf(d.id);
      if(i>-1)rem.days.splice(i,1);else rem.days.push(d.id);
      save();renderSettings();});
    dayWrap.appendChild(b);});
  remCard.appendChild(dayWrap);
  var timeRow=el('div','setrow bwrow');
  var timeIn=el('input');timeIn.type='time';timeIn.value=rem.time||'17:00';
  var timeBtn=el('button','smallbtn','حفظ الوقت');
  timeBtn.addEventListener('click',function(){
    if(timeIn.value){rem.time=timeIn.value;rem.lastNotified='';save();toast('تم حفظ وقت التذكير ✓');}});
  timeRow.appendChild(timeIn);timeRow.appendChild(timeBtn);remCard.appendChild(timeRow);
  var permNote='تنبيه صريح: الإشعارات تصل فقط إذا سمحت بها للمتصفح، وعلى بعض الهواتف (خصوصاً آيفون) قد لا تصل والتطبيق مغلق تماماً. لذلك يظهر لك أيضاً تنبيه داخل التطبيق عند فتحه في يوم تمرين.';
  if('Notification' in window)permNote+=' حالة إذن الإشعارات الآن: '+(Notification.permission==='granted'?'مسموحة':Notification.permission==='denied'?'مرفوضة من إعدادات المتصفح':'لم تُطلب بعد')+'.';
  else permNote+=' هذا المتصفح لا يدعم الإشعارات، وسيعمل التنبيه داخل التطبيق فقط.';
  remCard.appendChild(el('div','muted',permNote));
  box.appendChild(remCard);
  if(installButtonVisible()){
    var install=el('button','ghostbtn','ثبّت التطبيق على الشاشة الرئيسية');
    install.id='install-btn';
    install.addEventListener('click',function(){
      if(window.deferredInstall){
        var promptEvent=window.deferredInstall;
        promptEvent.prompt();
        if(promptEvent.userChoice)promptEvent.userChoice.then(function(choice){
          if(choice&&choice.outcome==='accepted')markAppInstalled();
          else window.deferredInstall=null;
        }).catch(function(){});
      }
      else toast('من قائمة المتصفح اختر «إضافة إلى الشاشة الرئيسية»');});
    box.appendChild(install);
  }
}
window.addEventListener('beforeinstallprompt',function(e){
  e.preventDefault();
  window.deferredInstall=installButtonVisible()?e:null;
});
window.addEventListener('appinstalled',function(){
  markAppInstalled();
  toast('تم تثبيت التطبيق على جهازك ✓');
});
checkInstalledRelatedApps();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(function(){});
/* boot init, bound exactly once here (never inside import) */
if(!$('restplus').dataset.bound){
  $('restplus').dataset.bound='1';$('restskip').dataset.bound='1';
  $('restplus').addEventListener('click',function(){
    unlockAudio();
    if(restTimer.interval){restTimer.endsAt+=30000;restTimer.total+=30;restTick();}
  });
  $('restskip').addEventListener('click',function(){stopRest();});
}
document.addEventListener('visibilitychange',function(){
  if(document.hidden)return;
  restTick();fitTick();checkReminder();
});
showTab('home');
checkReminder();
setInterval(checkReminder,60000);
