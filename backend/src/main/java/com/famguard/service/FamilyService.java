package com.famguard.service;

import com.famguard.model.Family;
import com.famguard.model.User;
import com.famguard.repository.FamilyRepository;
import com.famguard.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

import java.util.Optional;

@Service
public class FamilyService {
    @Autowired private FamilyRepository familyRepository;
    @Autowired private UserRepository userRepository;
    
    public Family connectMember(Long parentId, String phone) {
        User parent = userRepository.findById(parentId).orElseThrow(() -> new RuntimeException("Parent missing"));
        Optional<User> childOpt = userRepository.findByPhoneNumber(phone);
        
        Family f = new Family();
        f.setParent(parent);
        f.setPhoneNumber(phone);
        
        if (childOpt.isPresent()) {
            f.setChild(childOpt.get());
            f.setStatus("ACCEPTED");
        } else {
            f.setStatus("PENDING");
        }
        return familyRepository.save(f);
    }
    
    public List<Family> getLinkedMembers(Long userId) {
        User user = userRepository.findById(userId).orElseThrow();
        if ("PARENT".equals(user.getRole())) {
            return familyRepository.findByParent(user);
        } else {
            return familyRepository.findByChild(user);
        }
    }
}
