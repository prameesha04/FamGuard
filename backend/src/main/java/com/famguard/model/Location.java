package com.famguard.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Entity
public class Location {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne 
    @JoinColumn(name = "user_id")
    private User user;
    
    private Double latitude;
    private Double longitude;
    private LocalDateTime timestamp;
}
