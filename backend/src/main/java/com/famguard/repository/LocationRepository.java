package com.famguard.repository;

import com.famguard.model.Location;
import com.famguard.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface LocationRepository extends JpaRepository<Location, Long> {
    List<Location> findByUserOrderByTimestampDesc(User user);
    Location findTopByUserOrderByTimestampDesc(User user);
}
