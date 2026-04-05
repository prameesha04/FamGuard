package com.famguard.repository;

import com.famguard.model.Usage;
import com.famguard.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDateTime;
import java.util.List;

public interface UsageRepository extends JpaRepository<Usage, Long> {
    List<Usage> findByUserOrderByTimestampDesc(User user);
}
