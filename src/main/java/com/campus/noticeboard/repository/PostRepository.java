package com.campus.noticeboard.repository;

import com.campus.noticeboard.entity.Post;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface PostRepository extends JpaRepository<Post, Long> {
    Page<Post> findByActiveTrue(Pageable pageable);
    Page<Post> findByCategoryIdAndActiveTrue(Long categoryId, Pageable pageable);
    Page<Post> findByAuthorIdAndActiveTrue(Long authorId, Pageable pageable);
    
    @Query("SELECT p FROM Post p WHERE p.active = true AND " +
           "(LOWER(p.title) LIKE LOWER(CONCAT('%',:keyword,'%')) OR " +
           "LOWER(p.content) LIKE LOWER(CONCAT('%',:keyword,'%')))")
    Page<Post> searchPosts(@Param("keyword") String keyword, Pageable pageable);
    
    List<Post> findTop10ByActiveTrueOrderByViewsDesc();
    List<Post> findTop10ByActiveTrueOrderByCreatedAtDesc();
}