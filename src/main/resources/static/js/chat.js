// 获取 DOM 元素
const messagesContainer = document.getElementById('messagesContainer');
const messageInput = document.getElementById('messageInput');
const sendButton = document.getElementById('sendButton');
const newChatBtn = document.getElementById('newChatBtn');

// 存储消息历史
let messageHistory = [];

// 自动调整文本框高度
function adjustTextareaHeight() {
    messageInput.style.height = 'auto';
    messageInput.style.height = Math.min(messageInput.scrollHeight, 200) + 'px';
}

// 监听输入变化
messageInput.addEventListener('input', function() {
    adjustTextareaHeight();
    sendButton.disabled = this.value.trim() === '';
});

// 处理 Enter 键发送
messageInput.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        if (this.value.trim() !== '') {
            sendMessage();
        }
    }
});

// 发送按钮点击事件
sendButton.addEventListener('click', sendMessage);

// 新对话按钮
newChatBtn.addEventListener('click', function() {
    messageHistory = [];
    messagesContainer.innerHTML = `
        <div class="welcome-message">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M12 8v8M8 12h8"></path>
            </svg>
            <h2>我能帮你做什么？</h2>
            <p>基于 Spring AI + DeepSeek 的智能对话系统</p>
        </div>
    `;
});

// 发送消息
async function sendMessage() {
    const message = messageInput.value.trim();
    if (message === '') return;

    // 清空输入框
    messageInput.value = '';
    messageInput.style.height = 'auto';
    sendButton.disabled = true;

    // 移除欢迎消息
    const welcomeMessage = messagesContainer.querySelector('.welcome-message');
    if (welcomeMessage) {
        welcomeMessage.remove();
    }

    // 添加用户消息
    addMessage('user', message);
    messageHistory.push(message);

    // 添加加载指示器
    const loadingId = addTypingIndicator();

    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ message: message })
        });

        if (!response.ok) {
            throw new Error('网络响应失败');
        }

        const data = await response.json();

        // 移除加载指示器
        removeTypingIndicator(loadingId);

        // 添加 AI 响应
        addMessage('ai', data.response);
        messageHistory.push(data.response);

    } catch (error) {
        removeTypingIndicator(loadingId);
        addMessage('ai', '抱歉，发生了错误：' + error.message);
    }
}

// 添加消息到聊天区域
function addMessage(type, content) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;

    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = type === 'user' ? 'U' : 'AI';

    const messageContent = document.createElement('div');
    messageContent.className = 'message-content';

    // 处理 Markdown 格式（简化版）
    messageContent.innerHTML = formatMessage(content);

    messageDiv.appendChild(avatar);
    messageDiv.appendChild(messageContent);

    messagesContainer.appendChild(messageDiv);
    scrollToBottom();
}

// 格式化消息（简单的 Markdown 处理）
function formatMessage(content) {
    let formatted = content
        // 代码块
        .replace(/```(\w+)?\n([\s\S]*?)```/g, '<pre><code>$2</code></pre>')
        // 行内代码
        .replace(/`([^`]+)`/g, '<code>$1</code>')
        // 加粗
        .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
        // 斜体
        .replace(/\*([^*]+)\*/g, '<em>$1</em>')
        // 换行
        .replace(/\n/g, '<br>');

    return formatted;
}

// 添加输入指示器
function addTypingIndicator() {
    const loadingId = 'loading-' + Date.now();
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message ai';
    messageDiv.id = loadingId;

    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = 'AI';

    const messageContent = document.createElement('div');
    messageContent.className = 'message-content';

    const typingIndicator = document.createElement('div');
    typingIndicator.className = 'typing-indicator';
    typingIndicator.innerHTML = '<span></span><span></span><span></span>';

    messageContent.appendChild(typingIndicator);
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(messageContent);

    messagesContainer.appendChild(messageDiv);
    scrollToBottom();

    return loadingId;
}

// 移除输入指示器
function removeTypingIndicator(id) {
    const loadingElement = document.getElementById(id);
    if (loadingElement) {
        loadingElement.remove();
    }
}

// 滚动到底部
function scrollToBottom() {
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// 页面加载完成后聚焦输入框
window.addEventListener('load', function() {
    messageInput.focus();
});

// 防止页面意外刷新时丢失对话
window.addEventListener('beforeunload', function(e) {
    if (messageHistory.length > 0) {
        e.preventDefault();
        e.returnValue = '';
    }
});
