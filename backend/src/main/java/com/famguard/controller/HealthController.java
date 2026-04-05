package com.famguard.controller;

import com.famguard.model.HealthLog;
import com.famguard.service.HealthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/health")
public class HealthController {
    @Autowired private HealthService healthService;
    
    @PostMapping
    public HealthLog add(@RequestParam("userId") Long userId, @RequestParam("bp") String bp, @RequestParam("sugar") Integer sugar) {
        return healthService.addLog(userId, bp, sugar);
    }
    
    @GetMapping("/{userId}")
    public List<HealthLog> getLogs(@PathVariable("userId") Long userId) {
        return healthService.getLogs(userId);
    }
}
