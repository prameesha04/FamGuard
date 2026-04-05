package com.famguard.controller;

import com.famguard.model.User;
import com.famguard.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
public class AuthController {
    @Autowired private AuthService authService;
    
    @PostMapping("/register")
    public User register(@RequestBody User user, @RequestParam(value = "invite", required = false) Long invite) { 
        return authService.register(user, invite); 
    }
    
    @PostMapping("/login")
    public User login(@RequestBody User loginReq) { 
        return authService.login(loginReq.getEmail(), loginReq.getPassword()); 
    }
}
