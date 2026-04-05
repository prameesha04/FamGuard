package com.famguard.controller;

import com.famguard.model.Location;
import com.famguard.service.LocationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/location")
public class LocationController {
    @Autowired private LocationService locationService;
    
    @PostMapping
    public Location updateLocation(@RequestBody Location locReq, @RequestParam("userId") Long userId) {
        return locationService.saveLocation(userId, locReq.getLatitude(), locReq.getLongitude());
    }
    
    @GetMapping("/{userId}/latest")
    public Location getLatest(@PathVariable("userId") Long userId) { 
        return locationService.getLatestLocation(userId); 
    }
    
    @GetMapping("/{userId}/history")
    public List<Location> getHistory(@PathVariable("userId") Long userId) { 
        return locationService.getHistory(userId); 
    }

    @GetMapping("/group/{userId}")
    public List<Location> getGroupLocations(@PathVariable("userId") Long userId) {
        return locationService.getGroupLocations(userId);
    }

    @PostMapping("/update")
    @CrossOrigin(origins = "*")
    public ResponseEntity<?> updateLocation(@RequestBody Map<String, Object> req) {
        Long userId = Long.valueOf(req.get("userId").toString());
        Double lat = Double.valueOf(req.get("latitude").toString());
        Double lng = Double.valueOf(req.get("longitude").toString());
        locationService.updateLocation(userId, lat, lng);
        return ResponseEntity.ok("Location updated");
    }

    @GetMapping("/linked/{userId}")
    @CrossOrigin(origins = "*")
    public List<Map<String, Object>> getLinkedLocations(@PathVariable("userId") Long userId) {
        return locationService.getLinkedLatestLocations(userId);
    }

    @GetMapping("/demo/{phoneNumber}")
    @CrossOrigin(origins = "*")
    public ResponseEntity<?> getDemoLocation(@PathVariable("phoneNumber") String phoneNumber) {
        // Simulated data for demo purposes
        if (phoneNumber.equals("9876543210")) { // Simulated "Father"
            return ResponseEntity.ok(Map.of(
                "name", "Father (Simulated)",
                "latitude", 40.7128,
                "longitude", -74.0060,
                "status", "Moving - Near Work",
                "lastUpdate", "Just now"
            ));
        } else if (phoneNumber.equals("1234567890")) { // Simulated "Child"
            return ResponseEntity.ok(Map.of(
                "name", "Child (Simulated)",
                "latitude", 51.5074,
                "longitude", -0.1278,
                "status", "Stationary - At School",
                "lastUpdate", "2 mins ago"
            ));
        } else {
            return ResponseEntity.status(404).body(Map.of("message", "Phone number not found in tracked list"));
        }
    }
}
