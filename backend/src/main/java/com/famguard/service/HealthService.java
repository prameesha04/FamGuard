package com.famguard.service;

import com.famguard.model.HealthLog;
import com.famguard.model.User;
import com.famguard.repository.HealthLogRepository;
import com.famguard.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;

@Service
public class HealthService {
    @Autowired private HealthLogRepository healthLogRepository;
    @Autowired private UserRepository userRepository;
    
    public HealthLog addLog(Long userId, String bp, Integer sugar) {
        User u = userRepository.findById(userId).orElseThrow();
        HealthLog log = new HealthLog();
        log.setUser(u);
        log.setBp(bp);
        log.setSugar(sugar);
        log.setDate(LocalDate.now());
        return healthLogRepository.save(log);
    }
    
    public List<HealthLog> getLogs(Long userId) {
        return healthLogRepository.findByUserOrderByDateDesc(userRepository.findById(userId).orElseThrow());
    }
}
