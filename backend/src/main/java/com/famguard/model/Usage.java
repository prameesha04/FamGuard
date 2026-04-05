package com.famguard.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Entity
public class Usage {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne 
    @JoinColumn(name = "user_id")
    private User user;
    
    private String appName;
    private Integer usageTime; // usage time in minutes
    private LocalDateTime timestamp;
}
