package com.example.chat.service;

import org.springframework.ai.chat.messages.UserMessage;
import org.springframework.ai.chat.model.ChatModel;
import org.springframework.ai.chat.prompt.Prompt;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ChatService {

    private final ChatModel chatModel;

    public ChatService(ChatModel chatModel) {
        this.chatModel = chatModel;
    }

    /**
     * 简单的聊天接口
     * @param userMessage 用户消息
     * @return AI 响应
     */
    public String chat(String userMessage) {
        if (userMessage == null || userMessage.trim().isEmpty()) {
            return "请输入有效的问题。";
        }

        try {
            Prompt prompt = new Prompt(new UserMessage(userMessage));
            return chatModel.call(prompt).getResult().getOutput().getText();
        } catch (Exception e) {
            return "错误: " + e.getMessage() + "\n\n请检查 API Key 配置是否正确。";
        }
    }

    /**
     * 带历史消息的聊天接口
     * @param messages 消息历史列表
     * @param currentMessage 当前消息
     * @return AI 响应
     */
    public String chatWithHistory(List<String> messages, String currentMessage) {
        if (currentMessage == null || currentMessage.trim().isEmpty()) {
            return "请输入有效的问题。";
        }

        try {
            StringBuilder context = new StringBuilder();
            if (messages != null && !messages.isEmpty()) {
                context.append("以下是我们的对话历史:\n");
                for (int i = 0; i < messages.size(); i++) {
                    context.append(messages.get(i)).append("\n");
                }
            }

            String fullMessage = context.length() > 0
                ? context.toString() + "\n当前问题: " + currentMessage
                : currentMessage;

            Prompt prompt = new Prompt(new UserMessage(fullMessage));
            return chatModel.call(prompt).getResult().getOutput().getText();
        } catch (Exception e) {
            return "错误: " + e.getMessage() + "\n\n请检查 API Key 配置是否正确。";
        }
    }
}
