package com.famguard.repository;

import com.famguard.model.HealthLog;
import com.famguard.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface HealthLogRepository extends JpaRepository<HealthLog, Long> {
    List<HealthLog> findByUserOrderByDateDesc(User user);
}
