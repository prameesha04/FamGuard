package com.famguard.model;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
public class Family {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne 
    @JoinColumn(name = "parent_id")
    private User parent;
    
    @ManyToOne 
    @JoinColumn(name = "child_id")
    private User child;
    
    private String status; // PENDING or ACCEPTED
    private String inviteName;
    private String phoneNumber;
}
