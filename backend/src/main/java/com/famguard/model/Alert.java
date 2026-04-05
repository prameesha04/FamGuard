package com.famguard.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Entity
public class Alert {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne 
    @JoinColumn(name = "user_id")
    private User user;
    
    private String type; // e.g., "SOS", "USAGE"
    private String message;
    private LocalDateTime timestamp;
}
