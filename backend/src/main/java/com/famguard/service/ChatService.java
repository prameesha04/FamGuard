package com.famguard.service;

import com.famguard.model.Family;
import com.famguard.model.Message;
import com.famguard.model.User;
import com.famguard.repository.FamilyRepository;
import com.famguard.repository.MessageRepository;
import com.famguard.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.stream.Collectors;
import java.util.List;
import java.util.ArrayList;

@Service
public class ChatService {
    @Autowired private MessageRepository messageRepository;
    @Autowired private UserRepository userRepository;
    @Autowired private FamilyRepository familyRepository;
    
    private boolean isLinked(User u1, User u2) {
        if ("PARENT".equals(u1.getRole())) {
            return familyRepository.findByParent(u1).stream()
                .anyMatch(f -> "ACCEPTED".equals(f.getStatus()) && f.getChild() != null && f.getChild().getId().equals(u2.getId()));
        } else {
            return familyRepository.findByChild(u1).stream()
                .anyMatch(f -> "ACCEPTED".equals(f.getStatus()) && f.getParent() != null && f.getParent().getId().equals(u2.getId()));
        }
    }

    public Message sendMessage(Long senderId, Long receiverId, String content) {
        User s = userRepository.findById(senderId).orElseThrow();
        User r = userRepository.findById(receiverId).orElseThrow();
        if (!isLinked(s, r)) throw new RuntimeException("Not linked");
        Message m = new Message();
        m.setSender(s);
        m.setReceiver(r);
        m.setMessage(content);
        m.setTimestamp(LocalDateTime.now());
        return messageRepository.save(m);
    }
    
    public List<Message> getChat(Long u1, Long u2) {
        User user1 = userRepository.findById(u1).orElseThrow();
        User user2 = userRepository.findById(u2).orElseThrow();
        if (!isLinked(user1, user2)) return new ArrayList<>();
        return messageRepository.findChatHistory(user1, user2);
    }
    
    // Group Chat Methods
    @Autowired private FamilyLinkService familyLinkService;

    public Message sendGroupMessage(Long senderId, String content) {
        User s = userRepository.findById(senderId).orElseThrow(() -> new RuntimeException("Sender not found"));
        // For group messages, receiver is null, implying broadcast to group
        Message m = new Message();
        m.setSender(s);
        m.setMessage(content);
        m.setTimestamp(LocalDateTime.now());
        return messageRepository.save(m);
    }

    public List<Message> getGroupChat(Long userId) {
        // Get all linked users + the user themselves
        List<User> groupMembers = familyLinkService.getLinkedMembers(userId);
        User currentUser = userRepository.findById(userId).orElseThrow();
        groupMembers.add(currentUser);
        
        // Fetch all messages where the sender is in the group and receiver is null (group message)
        List<Message> allMessages = messageRepository.findAll();
        List<Long> memberIds = groupMembers.stream().map(User::getId).collect(Collectors.toList());
        
        // Filter messages
        return allMessages.stream()
                .filter(m -> m.getSender() != null && memberIds.contains(m.getSender().getId()) && m.getReceiver() == null)
                .sorted((m1, m2) -> m1.getTimestamp().compareTo(m2.getTimestamp()))
                .collect(Collectors.toList());
    }
}
