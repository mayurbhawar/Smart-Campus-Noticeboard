package com.campus.noticeboard.controller;

import com.campus.noticeboard.entity.Category;
import com.campus.noticeboard.entity.Subscription;
import com.campus.noticeboard.service.SubscriptionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import com.campus.noticeboard.entity.User;
import com.campus.noticeboard.repository.UserRepository;
import java.util.List;

@RestController
@RequestMapping("/api/subscriptions")
@RequiredArgsConstructor
public class SubscriptionController {

    private final SubscriptionService subscriptionService;
    private final UserRepository userRepository;

    @PostMapping("/{categoryId}")
    public ResponseEntity<Subscription> subscribe(
            @PathVariable Long categoryId,
            Authentication authentication) {
        User user = userRepository.findByUsername(authentication.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));
        return ResponseEntity.ok(subscriptionService.subscribe(user.getId(), categoryId));
    }

    @DeleteMapping("/{categoryId}")
    public ResponseEntity<Void> unsubscribe(
            @PathVariable Long categoryId,
            Authentication authentication) {
        User user = userRepository.findByUsername(authentication.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));
        subscriptionService.unsubscribe(user.getId(), categoryId);
        return ResponseEntity.ok().build();
    }

    @GetMapping
    public ResponseEntity<List<Category>> getMySubscriptions(Authentication authentication) {
        User user = userRepository.findByUsername(authentication.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));
        return ResponseEntity.ok(subscriptionService.getSubscribedCategories(user.getId()));
    }
}