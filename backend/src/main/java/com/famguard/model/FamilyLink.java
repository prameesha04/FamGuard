package com.famguard.model;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
public class FamilyLink {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    @ManyToOne
    @JoinColumn(name = "linked_user_id")
    private User linkedUser;
}
