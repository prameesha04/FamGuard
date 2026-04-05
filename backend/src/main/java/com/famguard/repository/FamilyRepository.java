package com.famguard.repository;

import com.famguard.model.Family;
import com.famguard.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface FamilyRepository extends JpaRepository<Family, Long> {
    List<Family> findByParent(User parent);
    List<Family> findByChild(User child);
    List<Family> findByPhoneNumberAndStatus(String phoneNumber, String status);
}
