package com.famguard.controller;

import com.famguard.model.FamilyLink;
import com.famguard.model.User;
import com.famguard.service.FamilyLinkService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/family-links")
@CrossOrigin(origins = "*")
public class FamilyLinkController {

    @Autowired
    private FamilyLinkService familyLinkService;

    @PostMapping("/connect")
    public FamilyLink connect(@RequestBody Map<String, Object> payload) {
        Long userId = Long.valueOf(payload.get("userId").toString());
        String email = payload.get("email").toString();
        return familyLinkService.connectViaEmail(userId, email);
    }

    @GetMapping("/family/linked/{userId}")
    public List<User> getLinkedMembersDynamic(@PathVariable("userId") Long userId) {
        return familyLinkService.getLinkedMembers(userId);
    }
}
