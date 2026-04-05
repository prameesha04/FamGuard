package com.famguard.service;

import com.famguard.model.Location;
import com.famguard.model.User;
import com.famguard.repository.LocationRepository;
import com.famguard.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Service
public class LocationService {
    @Autowired private LocationRepository locationRepository;
    @Autowired private UserRepository userRepository;
    @Autowired private FamilyLinkService familyLinkService;
    
    public Location saveLocation(Long userId, Double lat, Double lng) {
        User u = userRepository.findById(userId).orElseThrow();
        Location loc = new Location();
        loc.setUser(u);
        loc.setLatitude(lat);
        loc.setLongitude(lng);
        loc.setTimestamp(LocalDateTime.now());
        return locationRepository.save(loc);
    }
    
    public Location getLatestLocation(Long userId) {
        return locationRepository.findTopByUserOrderByTimestampDesc(userRepository.findById(userId).orElseThrow());
    }
    
    public List<Location> getHistory(Long userId) {
        return locationRepository.findByUserOrderByTimestampDesc(userRepository.findById(userId).orElseThrow());
    }

    public List<Location> getGroupLocations(Long userId) {
        List<User> groupMembers = familyLinkService.getLinkedMembers(userId);
        User currentUser = userRepository.findById(userId).orElseThrow();
        groupMembers.add(currentUser);
        
        List<Location> groupLocations = new ArrayList<>();
        for (User u : groupMembers) {
            Location loc = locationRepository.findTopByUserOrderByTimestampDesc(u);
            if (loc != null) {
                groupLocations.add(loc);
            }
        }
        return groupLocations;
    }

    public Location updateLocation(Long userId, Double lat, Double lng) {
        return saveLocation(userId, lat, lng);
    }

    public List<Map<String, Object>> getLinkedLatestLocations(Long userId) {
        List<User> members = familyLinkService.getLinkedMembers(userId);
        // Also include the logged-in user
        User currentUser = userRepository.findById(userId).orElseThrow();
        members.add(currentUser);

        List<Map<String, Object>> results = new ArrayList<>();
        for (User u : members) {
            Location loc = locationRepository.findTopByUserOrderByTimestampDesc(u);
            if (loc != null) {
                Map<String, Object> map = new java.util.HashMap<>();
                map.put("id", loc.getId());
                map.put("latitude", loc.getLatitude());
                map.put("longitude", loc.getLongitude());
                map.put("name", u.getName());
                map.put("role", u.getRole());
                map.put("timestamp", loc.getTimestamp());
                results.add(map);
            }
        }
        return results;
    }
}
