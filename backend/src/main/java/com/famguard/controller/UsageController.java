package com.famguard.controller;

import com.famguard.model.Usage;
import com.famguard.service.UsageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/usage")
public class UsageController {
    @Autowired private UsageService usageService;
    
    @PostMapping("/add")
    public Usage add(@RequestParam("userId") Long userId, @RequestParam("appName") String appName, @RequestParam("minutes") Integer minutes) {
        return usageService.addUsage(userId, appName, minutes);
    }
    
    @GetMapping("/{userId}")
    public List<Usage> getUsage(@PathVariable("userId") Long userId) {
        return usageService.getUsage(userId);
    }
}
