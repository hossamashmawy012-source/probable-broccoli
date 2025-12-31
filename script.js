const questions = [
    { q: "عندما تذاكر للامتحان، أي طريقة تفضل؟", a: "قراءة الملاحظات والكتب", b: "الاستماع للمحاضرات أو شرح الزملاء", c: "كتابة الملخصات وحل التمارين" },
    { q: "إذا كنت تحاول حفظ كلمة جديدة، فأنت عادةً:", a: "تتخيل شكل الكلمة في عقلك", b: "تنطقها بصوت عالٍ عدة مرات", c: "تكتبها بيدك مراراً وتكراراً" },
    { q: "عندما تشرح شيئاً لصديقك، فأنت:", a: "ترسم له مخططاً أو توضيحاً", b: "تكتفي بالشرح الشفهي المفصل", c: "تستخدم يديك وحركاتك لتوصيل الفكرة" },
    { q: "في وقت الفراغ، تفضل:", a: "قراءة كتاب أو قصة", b: "الاستماع للموسيقى أو البودكاست", c: "القيام بنشاط يدوي أو رياضة" },
    { q: "ما الذي يشتت انتباهك أكثر أثناء المذاكرة؟", a: "الفوضى البصرية والمكان غير المرتب", b: "الضوضاء والأصوات المحيطة", c: "الجلوس لفترة طويلة دون حركة" },
    { q: "كيف تتذكر الاتجاهات لمكان جديد؟", a: "تنظر إلى الخريطة", b: "تطلب من أحد أن يصف لك الطريق شفهياً", c: "تذهب بنفسك وتعتمد على تكرار الحركة" },
    { q: "عند شراء جهاز جديد، كيف تعرف طريقة تشغيله؟", a: "تقرأ كتيب الإرشادات والصور", b: "تبحث عن فيديو شرح على اليوتيوب", c: "تبدأ بتجربة الأزرار بنفسك مباشرة" },
    { q: "في الفصل الدراسي، تحب أن:", a: "تنظر إلى السبورة وما يكتبه المعلم", b: "تستمع جيداً لنبرة صوت المعلم", c: "تشارك في الأنشطة والتجارب العملية" },
    { q: "ما هو شعورك عندما تنجز مهامك؟", a: "ترتاح لرؤية القائمة وهي مكتملة", b: "تحب أن تسمع كلمة تشجيع من أحد", c: "تشعر بالرضا عند شطب المهام بيدك" },
    { q: "أفضل طريقة بالنسبة لك للمراجعة النهائية هي:", a: "استخدام الألوان والهايلايت في الكتاب", b: "مناقشة المعلومات مع صديق", c: "إعادة حل الامتحانات السابقة يدوياً" }
];

let currentIdx = 0;
let scores = { a: 0, b: 0, c: 0 };

// 2. منطق الاختبار
function startQuiz() {
    document.getElementById('start-screen').classList.add('hidden');
    document.getElementById('quiz-container').classList.remove('hidden');
    showQuestion();
}

function showQuestion() {
    const q = questions[currentIdx];
    document.getElementById('q-num').innerText = currentIdx + 1;
    document.getElementById('question-text').innerText = q.q;
    
    const optionsDiv = document.getElementById('options');
    optionsDiv.innerHTML = `
        <button onclick="recordAnswer('a')">${q.a}</button>
        <button onclick="recordAnswer('b')">${q.b}</button>
        <button onclick="recordAnswer('c')">${q.c}</button>
    `;
}

function recordAnswer(choice) {
    scores[choice]++;
    currentIdx++;
    
    if (currentIdx < questions.length) {
        showQuestion();
    } else {
        finishQuiz();
    }
}

function finishQuiz() {
    document.getElementById('quiz-box').classList.add('hidden');
    document.getElementById('result-box').classList.remove('hidden');
    document.getElementById('teacher-msg').innerText = "أحسنت! انتهينا.";

    let resultTitle = "";
    let resultDesc = "";

    // حساب النتيجة النهائية
    if (scores.a >= scores.b && scores.a >= scores.c) {
        resultTitle = "أنت متعلم بصري (Visual) 👁️";
        resultDesc = "أفضل طريقة لك هي القراءة، استخدام الألوان، والخرائط الذهنية.";
    } else if (scores.b >= scores.a && scores.b >= scores.c) {
        resultTitle = "أنت متعلم سمعي (Auditory) 🎧";
        resultDesc = "تتعلم بشكل أفضل من خلال الاستماع، الشرح الشفهي، وتسجيل الملاحظات صوتياً.";
    } else {
        resultTitle = "أنت متعلم حركي/كتابي (Kinesthetic) ✍️";
        resultDesc = "تفضل التعلم عن طريق الكتابة باليد، الحركة، والتطبيق العملي للمعلومات.";
    }

    document.getElementById('result-text').innerText = resultTitle;
    document.getElementById('result-desc').innerText = resultDesc;
}

// 3. منطق الجدول والتنبيهات
function showPlanner() {
    document.getElementById('quiz-container').classList.add('hidden');
    document.getElementById('planner-container').classList.remove('hidden');
}
function finishQuiz() {
    // تخزين العناصر في متغيرات لتجنب أخطاء السطر 78
    const quizBox = document.getElementById('quiz-box');
    const resultBox = document.getElementById('result-box');
    const teacherMsg = document.getElementById('teacher-msg');
    const resultText = document.getElementById('result-text');
    const resultDesc = document.getElementById('result-desc');

    // التحقق من وجود العناصر قبل تنفيذ الأوامر
    if (quizBox) quizBox.classList.add('hidden');
    if (resultBox) resultBox.classList.remove('hidden');
    if (teacherMsg) {
        teacherMsg.innerText = "أحسنت! بالتوفيق يا بطل";
        teacherMsg.style.display = "block"; // إظهار الرسالة فوق المعلم
    }

    let title = "";
    let desc = "";

    // منطق تحديد النتيجة بناءً على الإجابات الأكثر تكراراً
    if (scores.a >= scores.b && scores.a >= scores.c) {
        title = "أنت متعلم بصري (Visual) 👁️";
        desc = "عقلك يترجم المعلومات كصور. جرب استخدام الألوان والخرائط الذهنية.";
    } else if (scores.b >= scores.a && scores.b >= scores.c) {
        title = "أنت متعلم سمعي (Auditory) 🎧";
        desc = "تتعلم أفضل عبر الأذنين. جرب تسجيل ملاحظاتك بصوتك والاستماع لها.";
    } else {
        title = "أنت متعلم حركي/كتابي (Kinesthetic) ✍️";
        desc = "يدك هي مفتاح عقلك. المذاكرة عبر الكتابة والحل العملي هي الأنسب لك.";
    }

    if (resultText) resultText.innerText = title;
    if (resultDesc) resultDesc.innerText = desc;
}

// 3. منطق الجدول والتنبيهات المطور
function showPlanner() {
    const quizContainer = document.getElementById('quiz-container');
    const plannerContainer = document.getElementById('planner-container');
    
    if (quizContainer) quizContainer.classList.add('hidden');
    if (plannerContainer) {
        plannerContainer.classList.remove('hidden');
        renderTasks(); // استدعاء المهام المحفوظة عند فتح الجدول
    }
}

// مصفوفة لتخزين المهام (تحاول القراءة من ذاكرة المتصفح أولاً)
let tasks = JSON.parse(localStorage.getItem('myStudyTasks')) || [];

function addTask() {
    const input = document.getElementById('task-input');
    if (!input || input.value.trim() === "") return;

    // إضافة المهمة للمصفوفة
    const newTask = {
        id: Date.now(),
        text: input.value,
        completed: false
    };

    tasks.push(newTask);
    saveTasks();
    input.value = "";
    renderTasks();
}

function renderTasks() {
    const list = document.getElementById('task-list');
    if (!list) return;
    
    list.innerHTML = "";
    tasks.forEach(task => {
        const li = document.createElement('li');
        li.style.marginBottom = "10px";
        li.innerHTML = `
            <input type="checkbox" ${task.completed ? 'checked' : ''} 
                   onclick="toggleTask(${task.id})">
            <span style="${task.completed ? 'text-decoration: line-through' : ''}">${task.text}</span>
            <button onclick="deleteTask(${task.id})" style="margin-right:10px; background:red; padding:2px 5px; font-size:12px">حذف</button>
        `;
        list.appendChild(li);
    });
}

function toggleTask(id) {
    tasks = tasks.map(t => t.id === id ? {...t, completed: !t.completed} : t);
    saveTasks();
    renderTasks();
}

function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    saveTasks();
    renderTasks();
}

function saveTasks() {
    localStorage.setItem('myStudyTasks', JSON.stringify(tasks));
}

// نظام التنبيهات الذكي
setInterval(() => {
    const plannerVisible = !document.getElementById('planner-container')?.classList.contains('hidden');
    const hasUnfinishedTasks = tasks.some(t => !t.completed);

    if (hasUnfinishedTasks && plannerVisible) {
        // نستخدم Notification API إذا سمح المستخدم، أو alert كبديل
        if (Notification.permission === "granted") {
            new Notification("تنبيه المذاكرة", { body: "لديك مهام لم تنتهِ منها بعد، لا تؤجل عمل اليوم إلى الغد!" });
        } else {
            alert("تذكير: لم تنهِ جميع مهام المذاكرة لليوم بعد!");
        }
    }
}, 600000); // تنبيه كل 10 دقائق لتجنب الإزعاج

// طلب إذن الإشعارات عند تحميل الصفحة
if (typeof Notification !== "undefined") {
    Notification.requestPermission();
}