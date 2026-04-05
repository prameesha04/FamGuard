package com.famguard.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Entity
public class Reminder {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne 
    @JoinColumn(name = "user_id")
    private User user;
    
    private String type; // e.g., "MEDICINE", "APPOINTMENT"
    private String message;
    private LocalDateTime date;
}
