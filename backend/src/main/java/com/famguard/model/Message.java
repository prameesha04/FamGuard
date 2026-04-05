package com.famguard.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Entity
public class Message {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne 
    @JoinColumn(name = "sender_id")
    private User sender;
    
    @ManyToOne 
    @JoinColumn(name = "receiver_id")
    private User receiver;
    
    private String message;
    private LocalDateTime timestamp;
}
