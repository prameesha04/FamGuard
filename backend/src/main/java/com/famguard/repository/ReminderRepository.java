package com.famguard.repository;

import com.famguard.model.Reminder;
import com.famguard.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ReminderRepository extends JpaRepository<Reminder, Long> {
    List<Reminder> findByUserOrderByDateAsc(User user);
}
