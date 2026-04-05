package com.famguard.controller;

import com.famguard.model.Family;
import com.famguard.service.FamilyService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/family")
public class FamilyController {
    @Autowired private FamilyService familyService;
    
    @PostMapping("/connect")
    public Family connect(@RequestBody Map<String, Object> payload) {
        Long parentId = Long.valueOf(payload.get("parentId").toString());
        String phone = payload.get("phoneNumber").toString();
        return familyService.connectMember(parentId, phone);
    }
    
    @GetMapping("/{userId}")
    public List<Family> getLinkedMembers(@PathVariable("userId") Long userId) {
        return familyService.getLinkedMembers(userId);
    }
}
