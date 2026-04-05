package com.famguard.controller;

import com.famguard.model.Alert;
import com.famguard.service.AlertService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/alert")
public class AlertController {
    @Autowired private AlertService alertService;
    
    @PostMapping
    public Alert create(@RequestParam("userId") Long userId, @RequestParam("type") String type, @RequestParam("message") String message) {
        return alertService.createAlert(userId, type, message);
    }
    
    @PostMapping("/sos")
    public Alert createSos(@RequestParam("userId") Long userId, @RequestParam("lat") Double lat, @RequestParam("lng") Double lng) {
        return alertService.createSos(userId, lat, lng);
    }
    
    @GetMapping("/{userId}")
    public List<Alert> getAlerts(@PathVariable("userId") Long userId) {
        return alertService.getAlerts(userId);
    }

    @GetMapping("/activity/{userId}")
    @CrossOrigin(origins = "*")
    public List<Alert> getActivity(@PathVariable("userId") Long userId) {
        return alertService.getLinkedAlerts(userId);
    }
}
