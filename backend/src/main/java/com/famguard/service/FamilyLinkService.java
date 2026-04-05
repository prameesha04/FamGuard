package com.famguard.service;

import com.famguard.model.FamilyLink;
import com.famguard.model.User;
import com.famguard.repository.FamilyLinkRepository;
import com.famguard.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.ArrayList;

@Service
public class FamilyLinkService {

    @Autowired
    private FamilyLinkRepository familyLinkRepository;

    @Autowired
    private UserRepository userRepository;

    public FamilyLink connectViaEmail(Long userId, String email) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        User linkedUser = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + email));

        if (user.getId().equals(linkedUser.getId())) {
            throw new RuntimeException("Cannot link with yourself");
        }

        List<FamilyLink> existingLinks = familyLinkRepository.findByUsers(user, linkedUser);
        if (!existingLinks.isEmpty()) {
            return existingLinks.get(0); // already linked
        }

        FamilyLink link = new FamilyLink();
        link.setUser(user);
        link.setLinkedUser(linkedUser);
        return familyLinkRepository.save(link);
    }

    public List<User> getLinkedMembers(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<FamilyLink> links = familyLinkRepository.findByUserOrLinkedUser(user);
        List<User> linkedMembers = new ArrayList<>();

        for (FamilyLink link : links) {
            if (link.getUser().getId().equals(userId)) {
                linkedMembers.add(link.getLinkedUser());
            } else {
                linkedMembers.add(link.getUser());
            }
        }
        return linkedMembers;
    }
}
