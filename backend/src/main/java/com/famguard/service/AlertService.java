package com.famguard.service;

import com.famguard.model.Alert;
import com.famguard.model.Location;
import com.famguard.model.User;
import com.famguard.repository.AlertRepository;
import com.famguard.repository.LocationRepository;
import com.famguard.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class AlertService {
    @Autowired private AlertRepository alertRepository;
    @Autowired private UserRepository userRepository;
    @Autowired private LocationRepository locationRepository;
    @Autowired private FamilyLinkService familyLinkService;
    
    public Alert createAlert(Long userId, String type, String message) {
        User u = userRepository.findById(userId).orElseThrow();
        Alert a = new Alert();
        a.setUser(u);
        a.setType(type);
        a.setMessage(message);
        a.setTimestamp(LocalDateTime.now());
        return alertRepository.save(a);
    }
    
    public Alert createSos(Long userId, Double lat, Double lng) {
        User u = userRepository.findById(userId).orElseThrow();
        Location loc = new Location();
        loc.setUser(u);
        loc.setLatitude(lat);
        loc.setLongitude(lng);
        loc.setTimestamp(LocalDateTime.now());
        locationRepository.save(loc);

        Alert a = new Alert();
        a.setUser(u);
        a.setType("SOS");
        a.setMessage("Emergency! Live location shared.");
        a.setTimestamp(LocalDateTime.now());
        return alertRepository.save(a);
    }
    
    public List<Alert> getAlerts(Long userId) {
        return alertRepository.findByUserOrderByTimestampDesc(userRepository.findById(userId).orElseThrow());
    }

    public List<Alert> getLinkedAlerts(Long userId) {
        List<User> members = familyLinkService.getLinkedMembers(userId);
        User currentUser = userRepository.findById(userId).orElseThrow();
        members.add(currentUser);
        
        List<Alert> allAlerts = new java.util.ArrayList<>();
        for (User u : members) {
            allAlerts.addAll(alertRepository.findByUserOrderByTimestampDesc(u));
        }
        allAlerts.sort((a, b) -> b.getTimestamp().compareTo(a.getTimestamp()));
        return allAlerts;
    }
}
