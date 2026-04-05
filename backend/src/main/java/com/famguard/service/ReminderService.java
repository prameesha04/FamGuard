package com.famguard.service;

import com.famguard.model.Reminder;
import com.famguard.model.User;
import com.famguard.repository.ReminderRepository;
import com.famguard.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class ReminderService {
    @Autowired private ReminderRepository reminderRepository;
    @Autowired private UserRepository userRepository;
    
    public Reminder addReminder(Long userId, String type, String message, LocalDateTime date) {
        User u = userRepository.findById(userId).orElseThrow();
        Reminder r = new Reminder();
        r.setUser(u);
        r.setType(type);
        r.setMessage(message);
        r.setDate(date);
        return reminderRepository.save(r);
    }
    
    public List<Reminder> getReminders(Long userId) {
        return reminderRepository.findByUserOrderByDateAsc(userRepository.findById(userId).orElseThrow());
    }
}
