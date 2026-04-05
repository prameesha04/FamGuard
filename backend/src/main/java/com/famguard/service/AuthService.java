package com.famguard.service;

import com.famguard.model.Family;
import com.famguard.model.User;
import com.famguard.repository.FamilyRepository;
import com.famguard.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class AuthService {
    @Autowired private UserRepository userRepository;
    @Autowired private FamilyRepository familyRepository;
    
    public User register(User user, Long inviteParentId) {
        User savedUser = userRepository.save(user);
        
        if (user.getPhoneNumber() != null && "CHILD".equals(user.getRole())) {
            List<Family> pending = familyRepository.findByPhoneNumberAndStatus(user.getPhoneNumber(), "PENDING");
            if (!pending.isEmpty()) {
                for (Family f : pending) {
                    f.setChild(savedUser);
                    f.setStatus("ACCEPTED");
                    familyRepository.save(f);
                }
            }
        }
        return savedUser;
    }
    
    public User login(String email, String password) {
        return userRepository.findByEmail(email)
            .filter(u -> u.getPassword().equals(password))
            .orElseThrow(() -> new RuntimeException("Invalid credentials"));
    }
}
