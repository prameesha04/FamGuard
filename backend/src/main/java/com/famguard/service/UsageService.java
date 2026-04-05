package com.famguard.service;

import com.famguard.model.Usage;
import com.famguard.model.User;
import com.famguard.repository.UsageRepository;
import com.famguard.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class UsageService {
    @Autowired private UsageRepository usageRepository;
    @Autowired private UserRepository userRepository;
    
    public Usage addUsage(Long userId, String appName, Integer minutes) {
        User u = userRepository.findById(userId).orElseThrow();
        Usage usage = new Usage();
        usage.setUser(u);
        usage.setAppName(appName);
        usage.setUsageTime(minutes);
        usage.setTimestamp(LocalDateTime.now());
        return usageRepository.save(usage);
    }
    
    public List<Usage> getUsage(Long userId) {
        return usageRepository.findByUserOrderByTimestampDesc(userRepository.findById(userId).orElseThrow());
    }
}
