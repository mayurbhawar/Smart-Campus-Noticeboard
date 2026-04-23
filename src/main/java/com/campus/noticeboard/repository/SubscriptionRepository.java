package com.campus.noticeboard.repository;

import com.campus.noticeboard.entity.Subscription;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface SubscriptionRepository extends JpaRepository<Subscription, Long> {
    List<Subscription> findByUserId(Long userId);
    List<Subscription> findByCategoryId(Long categoryId);
    boolean existsByUserIdAndCategoryId(Long userId, Long categoryId);
}