package com.famguard.controller;

import com.famguard.model.User;
import com.famguard.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/user")
@CrossOrigin(origins = "*")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/add-phone")
    public ResponseEntity<?> addPhone(@RequestBody Map<String, String> req) {
        Long userId = Long.parseLong(req.get("userId"));
        String phone = req.get("phoneNumber");

        if (phone == null || phone.length() != 10) {
            return ResponseEntity.badRequest().body("Invalid phone number. Must be 10 digits.");
        }

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        user.setPhoneNumber(phone);
        userRepository.save(user);
        return ResponseEntity.ok("Phone saved");
    }
}
