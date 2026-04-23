package com.campus.noticeboard.service;

import com.campus.noticeboard.entity.Category;
import com.campus.noticeboard.entity.Subscription;
import com.campus.noticeboard.entity.User;
import com.campus.noticeboard.repository.CategoryRepository;
import com.campus.noticeboard.repository.SubscriptionRepository;
import com.campus.noticeboard.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class SubscriptionService {

    private final SubscriptionRepository subscriptionRepository;
    private final CategoryRepository categoryRepository;
    private final UserRepository userRepository;

    public Subscription subscribe(Long userId, Long categoryId) {
        if (subscriptionRepository.existsByUserIdAndCategoryId(userId, categoryId)) {
            throw new RuntimeException("Already subscribed to this category");
        }

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        Category category = categoryRepository.findById(categoryId)
                .orElseThrow(() -> new RuntimeException("Category not found"));

        Subscription subscription = new Subscription();
        subscription.setUser(user);
        subscription.setCategory(category);

        return subscriptionRepository.save(subscription);
    }

    public void unsubscribe(Long userId, Long categoryId) {
        List<Subscription> subs = subscriptionRepository.findByUserId(userId);
        subs.stream()
            .filter(s -> s.getCategory().getId().equals(categoryId))
            .findFirst()
            .ifPresent(subscriptionRepository::delete);
    }

    public List<Subscription> getUserSubscriptions(Long userId) {
        return subscriptionRepository.findByUserId(userId);
    }

    public List<Category> getSubscribedCategories(Long userId) {
        return subscriptionRepository.findByUserId(userId)
                .stream()
                .map(Subscription::getCategory)
                .toList();
    }
}