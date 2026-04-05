package com.famguard.repository;

import com.famguard.model.FamilyLink;
import com.famguard.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface FamilyLinkRepository extends JpaRepository<FamilyLink, Long> {
    @Query("SELECT fl FROM FamilyLink fl WHERE fl.user = :user OR fl.linkedUser = :user")
    List<FamilyLink> findByUserOrLinkedUser(@Param("user") User user);
    
    @Query("SELECT fl FROM FamilyLink fl WHERE (fl.user = :user AND fl.linkedUser = :linkedUser) OR (fl.user = :linkedUser AND fl.linkedUser = :user)")
    List<FamilyLink> findByUsers(@Param("user") User user, @Param("linkedUser") User linkedUser);
}
