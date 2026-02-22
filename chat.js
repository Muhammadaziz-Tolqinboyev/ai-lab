// AI Chat functionality
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('chatForm')) {
        initChat();
    }
});

function initChat() {
    const chatForm = document.getElementById('chatForm');
    const chatInput = document.getElementById('chatInput');
    const chatMessages = document.getElementById('chatMessages');
    const newChatBtn = document.getElementById('newChatBtn');
    const quickPrompts = document.querySelectorAll('.quick-prompt');

    // Handle form submission
    chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const message = chatInput.value.trim();
        
        if (message) {
            sendMessage(message);
            chatInput.value = '';
        }
    });

    // Handle quick prompts
    quickPrompts.forEach(prompt => {
        prompt.addEventListener('click', () => {
            const message = prompt.textContent;
            sendMessage(message);
            
            // Hide welcome message
            const welcomeMsg = document.querySelector('.welcome-message');
            if (welcomeMsg) {
                welcomeMsg.style.display = 'none';
            }
        });
    });

    // New chat button
    if (newChatBtn) {
        newChatBtn.addEventListener('click', () => {
            chatMessages.innerHTML = `
                <div class="welcome-message">
                    <div class="welcome-icon">
                        <svg width="60" height="60" viewBox="0 0 100 100" fill="none">
                            <circle cx="50" cy="50" r="30" stroke="currentColor" stroke-width="2" opacity="0.3"/>
                            <circle cx="50" cy="50" r="20" stroke="currentColor" stroke-width="2" opacity="0.5"/>
                            <circle cx="50" cy="50" r="10" fill="currentColor"/>
                        </svg>
                    </div>
                    <h2 data-translate="chat.welcome">Salom! Men AI assistentman</h2>
                    <p data-translate="chat.welcomeDesc">Men sizga AI, dasturlash va texnologiyalar bo'yicha yordam bera olaman</p>
                    
                    <div class="quick-prompts">
                        <button class="quick-prompt" data-translate="chat.prompt1">Neyron tarmoqlar qanday ishlaydi?</button>
                        <button class="quick-prompt" data-translate="chat.prompt2">Python tilida kod yozishga yordam</button>
                        <button class="quick-prompt" data-translate="chat.prompt3">Mashina o'rganishini o'rganish</button>
                    </div>
                </div>
            `;
            
            // Re-apply translations
            const currentLang = localStorage.getItem('selectedLanguage') || 'uz';
            applyTranslations(currentLang);
            
            // Re-attach quick prompt listeners
            document.querySelectorAll('.quick-prompt').forEach(prompt => {
                prompt.addEventListener('click', () => {
                    const message = prompt.textContent;
                    sendMessage(message);
                    document.querySelector('.welcome-message').style.display = 'none';
                });
            });
        });
    }

    // Chat history items
    document.querySelectorAll('.chat-history-item').forEach(item => {
        item.addEventListener('click', () => {
            document.querySelectorAll('.chat-history-item').forEach(i => i.classList.remove('active'));
            item.classList.add('active');
        });
    });
}

function sendMessage(message) {
    const chatMessages = document.getElementById('chatMessages');
    
    // Hide welcome message if visible
    const welcomeMsg = document.querySelector('.welcome-message');
    if (welcomeMsg) {
        welcomeMsg.style.display = 'none';
    }
    
    // Add user message
    addMessage(message, 'user');
    
    // Simulate AI response after a delay
    setTimeout(() => {
        const aiResponse = generateAIResponse(message);
        addMessage(aiResponse, 'ai');
    }, 1000);
}

function addMessage(text, sender) {
    const chatMessages = document.getElementById('chatMessages');
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = sender === 'user' ? 'U' : 'AI';
    
    const content = document.createElement('div');
    content.className = 'message-content';
    content.textContent = text;
    
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(content);
    
    chatMessages.appendChild(messageDiv);
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function generateAIResponse(userMessage) {
    const currentLang = localStorage.getItem('selectedLanguage') || 'uz';
    
    const responses = {
        uz: {
            default: "Rahmat, sizning savolingiz qiziqarli. Men AI texnologiyalari bo'yicha ko'proq ma'lumot bera olaman.",
            neural: "Neyron tarmoqlar - bu miyamizning ishlash printsipiga taqlid qiluvchi sun'iy intellekt modellari. Ular ko'p qatlamli neyronlardan tashkil topgan va ma'lumotlardan o'rganish qobiliyatiga ega.",
            python: "Python - bu zamonaviy va kuchli dasturlash tili. U AI va mashina o'rganishi uchun juda mos. NumPy, Pandas, TensorFlow kabi kutubxonalar bilan ishlashni boshlashni maslahat beraman.",
            ml: "Mashina o'rganishi - bu kompyuterlarga aniq dasturlash orqali emas, balki ma'lumotlardan o'rganish orqali vazifalarni bajarishga imkon beradigan AI sohasi. U tasnif, bashorat va klasterlash kabi vazifalarda qo'llaniladi."
        },
        ru: {
            default: "Спасибо, ваш вопрос интересный. Я могу предоставить больше информации о технологиях ИИ.",
            neural: "Нейронные сети - это модели искусственного интеллекта, имитирующие работу нашего мозга. Они состоят из многослойных нейронов и способны обучаться на данных.",
            python: "Python - это современный и мощный язык программирования. Он очень подходит для ИИ и машинного обучения. Рекомендую начать работу с библиотеками NumPy, Pandas, TensorFlow.",
            ml: "Машинное обучение - это область ИИ, позволяющая компьютерам выполнять задачи, обучаясь на данных, а не через явное программирование. Применяется в классификации, предсказании и кластеризации."
        },
        en: {
            default: "Thank you, your question is interesting. I can provide more information about AI technologies.",
            neural: "Neural networks are AI models that mimic how our brain works. They consist of multi-layered neurons and can learn from data.",
            python: "Python is a modern and powerful programming language. It's very suitable for AI and machine learning. I recommend starting with libraries like NumPy, Pandas, TensorFlow.",
            ml: "Machine learning is an area of AI that allows computers to perform tasks by learning from data rather than explicit programming. It's used in classification, prediction, and clustering."
        }
    };
    
    const langResponses = responses[currentLang] || responses.uz;
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('neyron') || lowerMessage.includes('neural') || lowerMessage.includes('нейрон')) {
        return langResponses.neural;
    } else if (lowerMessage.includes('python')) {
        return langResponses.python;
    } else if (lowerMessage.includes('mashina') || lowerMessage.includes('machine') || lowerMessage.includes('машин')) {
        return langResponses.ml;
    } else {
        return langResponses.default;
    }
}
