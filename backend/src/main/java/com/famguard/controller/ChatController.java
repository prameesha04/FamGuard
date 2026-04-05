package com.famguard.controller;

import com.famguard.model.Message;
import com.famguard.service.ChatService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/chat")
public class ChatController {
    @Autowired private ChatService chatService;
    
    @PostMapping
    public Message send(@RequestParam Long senderId, @RequestParam Long receiverId, @RequestBody Message m) {
        return chatService.sendMessage(senderId, receiverId, m.getMessage());
    }
    
    @GetMapping("/messages")
    public List<Message> getChat(@RequestParam Long user1, @RequestParam Long user2) {
        return chatService.getChat(user1, user2);
    }

    @PostMapping("/send")
    public Message sendGroupMessage(@RequestBody Map<String, Object> payload) {
        Long senderId = Long.valueOf(payload.get("senderId").toString());
        String message = payload.get("message").toString();
        return chatService.sendGroupMessage(senderId, message);
    }

    @GetMapping("/group/{userId}")
    public List<com.famguard.model.Message> getGroupChat(@PathVariable("userId") Long userId) {
        return chatService.getGroupChat(userId);
    }
}
