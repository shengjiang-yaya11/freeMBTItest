// MBTI测试主逻辑

// 全局变量
let currentQuestionIndex = 0;
let answers = {};
let scores = {
    E: 0,
    I: 0,
    S: 0,
    N: 0,
    T: 0,
    F: 0,
    J: 0,
    P: 0
};
let currentQuestions = []; // 当前测试的题目列表

// DOM元素
const introPage = document.getElementById('intro-page');
const testPage = document.getElementById('test-page');
const resultPage = document.getElementById('result-page');

const startTestBtn = document.getElementById('start-test');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const submitBtn = document.getElementById('submit-btn');
const shareBtn = document.getElementById('share-btn');
const retakeBtn = document.getElementById('retake-btn');

const progressFill = document.getElementById('progress');
const progressText = document.getElementById('progress-text');
const questionNumber = document.getElementById('question-number');
const questionText = document.getElementById('question-text');
const optionA = document.getElementById('option-a');
const optionB = document.getElementById('option-b');
const optionBtns = document.querySelectorAll('.option-btn');

const resultType = document.getElementById('result-type');
const resultTitle = document.getElementById('result-title');
const resultDescription = document.getElementById('result-description');

const eiBar = document.getElementById('ei-bar');
const snBar = document.getElementById('sn-bar');
const tfBar = document.getElementById('tf-bar');
const jpBar = document.getElementById('jp-bar');

const eiValue = document.getElementById('ei-value');
const snValue = document.getElementById('sn-value');
const tfValue = document.getElementById('tf-value');
const jpValue = document.getElementById('jp-value');

// 初始化
function init() {
    // 绑定事件监听器
    startTestBtn.addEventListener('click', startTest);
    prevBtn.addEventListener('click', goToPrevQuestion);
    nextBtn.addEventListener('click', goToNextQuestion);
    submitBtn.addEventListener('click', submitTest);
    shareBtn.addEventListener('click', shareResult);
    retakeBtn.addEventListener('click', retakeTest);
    
    optionBtns.forEach(btn => {
        btn.addEventListener('click', selectOption);
    });
}

// 开始测试
function startTest() {
    // 获取用户选择的测试长度
    const selectedLength = document.querySelector('input[name="test-length"]:checked').value;
    const length = parseInt(selectedLength);
    
    // 根据选择加载对应数量的题目
    currentQuestions = getQuestionsByLength(length);
    
    // 重置全局变量
    currentQuestionIndex = 0;
    answers = {};
    scores = {
        E: 0,
        I: 0,
        S: 0,
        N: 0,
        T: 0,
        F: 0,
        J: 0,
        P: 0
    };
    
    // 加载第一题
    loadQuestion(currentQuestionIndex);
    
    // 切换页面
    introPage.classList.remove('active');
    testPage.classList.add('active');
}

// 加载题目
function loadQuestion(index) {
    const question = currentQuestions[index];
    
    // 更新题目信息
    questionNumber.textContent = `题目 ${index + 1}`;
    questionText.textContent = question.text;
    optionA.textContent = question.options.A.text;
    optionB.textContent = question.options.B.text;
    
    // 更新进度
    updateProgress(index + 1);
    
    // 更新导航按钮状态
    updateNavigationButtons(index);
    
    // 恢复已选答案
    restoreSelectedOption(index);
}

// 更新进度
function updateProgress(current) {
    const total = currentQuestions.length;
    const percentage = (current / total) * 100;
    
    progressFill.style.width = `${percentage}%`;
    progressText.textContent = `${current}/${total}`;
}

// 更新导航按钮状态
function updateNavigationButtons(index) {
    const total = currentQuestions.length;
    
    // 上一题按钮
    prevBtn.disabled = index === 0;
    
    // 下一题和提交按钮
    if (index === total - 1) {
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'inline-block';
    } else {
        nextBtn.style.display = 'inline-block';
        submitBtn.style.display = 'none';
    }
}

// 恢复已选答案
function restoreSelectedOption(index) {
    // 清除之前的选择状态
    optionBtns.forEach(btn => btn.classList.remove('selected'));
    
    // 如果有已选答案，恢复选择状态
    const questionId = currentQuestions[index].id;
    if (answers[questionId]) {
        const selectedOption = answers[questionId];
        document.querySelector(`[data-option="${selectedOption}"]`).classList.add('selected');
    }
}

// 选择选项
function selectOption(e) {
    const selectedBtn = e.target.closest('.option-btn');
    const selectedOption = selectedBtn.dataset.option;
    
    // 更新选择状态
    optionBtns.forEach(btn => btn.classList.remove('selected'));
    selectedBtn.classList.add('selected');
    
    // 保存答案
    const questionId = currentQuestions[currentQuestionIndex].id;
    answers[questionId] = selectedOption;
}

// 上一题
function goToPrevQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        loadQuestion(currentQuestionIndex);
    }
}

// 下一题
function goToNextQuestion() {
    // 检查是否已选择答案
    const questionId = currentQuestions[currentQuestionIndex].id;
    if (!answers[questionId]) {
        alert('请先选择一个答案');
        return;
    }
    
    if (currentQuestionIndex < currentQuestions.length - 1) {
        currentQuestionIndex++;
        loadQuestion(currentQuestionIndex);
    }
}

// 提交测试
function submitTest() {
    // 检查是否已选择答案
    const questionId = currentQuestions[currentQuestionIndex].id;
    if (!answers[questionId]) {
        alert('请先选择一个答案');
        return;
    }
    
    // 计算得分
    calculateScores();
    
    // 生成结果
    generateResult();
    
    // 切换到结果页
    testPage.classList.remove('active');
    resultPage.classList.add('active');
}

// 计算得分
function calculateScores() {
    // 重置得分
    scores = {
        E: 0,
        I: 0,
        S: 0,
        N: 0,
        T: 0,
        F: 0,
        J: 0,
        P: 0
    };
    
    // 遍历所有问题，计算得分
    currentQuestions.forEach(question => {
        const questionId = question.id;
        const selectedOption = answers[questionId];
        if (selectedOption) {
            const mbtiValue = question.options[selectedOption].value;
            scores[mbtiValue]++;
        }
    });
}

// 生成结果
function generateResult() {
    // 确定每个维度的类型
    const eiType = scores.E > scores.I ? 'E' : 'I';
    const snType = scores.S > scores.N ? 'S' : 'N';
    const tfType = scores.T > scores.F ? 'T' : 'F';
    const jpType = scores.J > scores.P ? 'J' : 'P';
    
    const mbtiType = eiType + snType + tfType + jpType;
    
    // 计算每个维度的百分比（用于进度条显示）
    // 根据当前测试的题目数量计算百分比
    const totalQuestionsPerDimension = currentQuestions.length / 4;
    const eiPercentage = (scores[eiType] / totalQuestionsPerDimension) * 100;
    const snPercentage = (scores[snType] / totalQuestionsPerDimension) * 100;
    const tfPercentage = (scores[tfType] / totalQuestionsPerDimension) * 100;
    const jpPercentage = (scores[jpType] / totalQuestionsPerDimension) * 100;
    
    // 更新结果页面
    resultType.textContent = mbtiType;
    resultTitle.textContent = mbtiResults[mbtiType].name;
    resultDescription.textContent = mbtiResults[mbtiType].description;
    
    // 更新维度进度条
    eiBar.style.width = `${eiPercentage}%`;
    snBar.style.width = `${snPercentage}%`;
    tfBar.style.width = `${tfPercentage}%`;
    jpBar.style.width = `${jpPercentage}%`;
    
    // 更新维度值
    eiValue.textContent = `${eiType} (${eiType === 'E' ? '外向' : '内向'})`;
    snValue.textContent = `${snType} (${snType === 'S' ? '感觉' : '直觉'})`;
    tfValue.textContent = `${tfType} (${tfType === 'T' ? '思考' : '情感'})`;
    jpValue.textContent = `${jpType} (${jpType === 'J' ? '判断' : '知觉'})`;
    
    // 生成维度详细解析
    generateDimensionAnalysis(eiType, snType, tfType, jpType);
    
    // 生成职业匹配建议
    generateCareerMatch(mbtiType);
    
    // 生成人际关系建议
    generateRelationshipAdvice(mbtiType);
    
    // 生成性格优势和劣势
    generateStrengthsWeaknesses(mbtiType);
}

// 生成维度详细解析
function generateDimensionAnalysis(eiType, snType, tfType, jpType) {
    const dimensionAnalysisContainer = document.getElementById('dimension-analysis');
    
    dimensionAnalysisContainer.innerHTML = `
        <div class="dimension-item">
            <h3>${eiType === 'E' ? '外向(E)' : '内向(I)'}</h3>
            <p>${dimensionAnalysis.EI[eiType]}</p>
        </div>
        <div class="dimension-item">
            <h3>${snType === 'S' ? '感觉(S)' : '直觉(N)'}</h3>
            <p>${dimensionAnalysis.SN[snType]}</p>
        </div>
        <div class="dimension-item">
            <h3>${tfType === 'T' ? '思考(T)' : '情感(F)'}</h3>
            <p>${dimensionAnalysis.TF[tfType]}</p>
        </div>
        <div class="dimension-item">
            <h3>${jpType === 'J' ? '判断(J)' : '知觉(P)'}</h3>
            <p>${dimensionAnalysis.JP[jpType]}</p>
        </div>
    `;
}

// 生成职业匹配建议
function generateCareerMatch(mbtiType) {
    const careerMatchContainer = document.getElementById('career-match');
    const careers = mbtiResults[mbtiType].career;
    
    let careerHtml = '<ul>';
    careers.forEach(career => {
        careerHtml += `<li>${career}</li>`;
    });
    careerHtml += '</ul>';
    
    careerMatchContainer.innerHTML = careerHtml;
}

// 生成人际关系建议
function generateRelationshipAdvice(mbtiType) {
    const relationshipAdviceContainer = document.getElementById('relationship-advice');
    const advice = mbtiResults[mbtiType].relationships;
    
    relationshipAdviceContainer.innerHTML = `<p>${advice}</p>`;
}

// 生成性格优势和劣势
function generateStrengthsWeaknesses(mbtiType) {
    const strengthsList = document.getElementById('strengths-list');
    const weaknessesList = document.getElementById('weaknesses-list');
    
    const strengths = mbtiResults[mbtiType].strengths;
    const weaknesses = mbtiResults[mbtiType].weaknesses;
    
    // 清空现有内容
    strengthsList.innerHTML = '';
    weaknessesList.innerHTML = '';
    
    // 添加优势
    strengths.forEach(strength => {
        const li = document.createElement('li');
        li.textContent = strength;
        strengthsList.appendChild(li);
    });
    
    // 添加劣势
    weaknesses.forEach(weakness => {
        const li = document.createElement('li');
        li.textContent = weakness;
        weaknessesList.appendChild(li);
    });
}

// 分享结果
function shareResult() {
    const mbtiType = resultType.textContent;
    const resultTitleText = resultTitle.textContent;
    
    const shareText = `我刚刚完成了MBTI性格测试，结果是${mbtiType} - ${resultTitleText}！你也来测试一下吧！`;
    
    // 简单的分享功能，实际项目中可以集成社交媒体API
    if (navigator.share) {
        navigator.share({
            title: '我的MBTI测试结果',
            text: shareText,
            url: window.location.href
        });
    } else {
        // 复制到剪贴板
        navigator.clipboard.writeText(shareText).then(() => {
            alert('测试结果已复制到剪贴板，可以分享给朋友了！');
        }).catch(err => {
            console.error('无法复制文本: ', err);
            alert('分享功能暂不可用，请手动复制结果。');
        });
    }
}

// 重新测试
function retakeTest() {
    // 重置变量
    currentQuestionIndex = 0;
    answers = {};
    scores = {
        E: 0,
        I: 0,
        S: 0,
        N: 0,
        T: 0,
        F: 0,
        J: 0,
        P: 0
    };
    
    // 重置DOM元素
    optionBtns.forEach(btn => btn.classList.remove('selected'));
    
    // 切换到引导页
    resultPage.classList.remove('active');
    introPage.classList.add('active');
    
    // 重新加载第一题
    loadQuestion(currentQuestionIndex);
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', init);
