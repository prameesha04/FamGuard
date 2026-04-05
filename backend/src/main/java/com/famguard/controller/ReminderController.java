package com.famguard.controller;

import com.famguard.model.Reminder;
import com.famguard.service.ReminderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/reminder")
public class ReminderController {
    @Autowired private ReminderService reminderService;
    
    @PostMapping
    public Reminder add(@RequestParam("userId") Long userId, @RequestParam("type") String type, @RequestParam("message") String message, 
                        @RequestParam("date") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime date) {
        return reminderService.addReminder(userId, type, message, date);
    }
    
    @GetMapping("/{userId}")
    public List<Reminder> getReminders(@PathVariable("userId") Long userId) {
        return reminderService.getReminders(userId);
    }
}
