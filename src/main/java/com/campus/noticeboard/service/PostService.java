package com.campus.noticeboard.service;

import com.campus.noticeboard.dto.PostRequest;
import com.campus.noticeboard.entity.Category;
import com.campus.noticeboard.entity.Post;
import com.campus.noticeboard.entity.User;
import com.campus.noticeboard.repository.CategoryRepository;
import com.campus.noticeboard.repository.PostRepository;
import com.campus.noticeboard.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class PostService {

    private final PostRepository postRepository;
    private final UserRepository userRepository;
    private final CategoryRepository categoryRepository;
    private static final String UPLOAD_DIR = "uploads/";

    public Page<Post> getPosts(int page, int size) {
        return postRepository.findByActiveTrue(PageRequest.of(page, size, Sort.by("pinned", "createdAt").descending()));
    }

    public Page<Post> getPostsByCategory(Long categoryId, int page, int size) {
        return postRepository.findByCategoryIdAndActiveTrue(categoryId, PageRequest.of(page, size, Sort.by("pinned", "createdAt").descending()));
    }

    public Page<Post> searchPosts(String keyword, int page, int size) {
        return postRepository.searchPosts(keyword, PageRequest.of(page, size, Sort.by("createdAt").descending()));
    }

    public Optional<Post> getPostById(Long id) {
        return postRepository.findById(id);
    }

    public Post createPost(PostRequest request, String username) {
        User author = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Post post = new Post();
        post.setTitle(request.getTitle());
        post.setContent(request.getContent());
        post.setAuthor(author);
        post.setPinned(request.isPinned());
        
        if (request.getCategoryId() != null) {
            Category category = categoryRepository.findById(request.getCategoryId())
                    .orElseThrow(() -> new RuntimeException("Category not found"));
            post.setCategory(category);
        }
        
        if (request.getTags() != null) {
            post.setTags(request.getTags());
        }

        return postRepository.save(post);
    }

    public Post updatePost(Long id, PostRequest request, String username) {
        Post post = postRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Post not found"));

        if (!post.getAuthor().getUsername().equals(username)) {
            throw new RuntimeException("Not authorized to update this post");
        }

        post.setTitle(request.getTitle());
        post.setContent(request.getContent());
        post.setPinned(request.isPinned());
        
        if (request.getCategoryId() != null) {
            Category category = categoryRepository.findById(request.getCategoryId())
                    .orElseThrow(() -> new RuntimeException("Category not found"));
            post.setCategory(category);
        }
        
        if (request.getTags() != null) {
            post.setTags(request.getTags());
        }

        return postRepository.save(post);
    }

    public void deletePost(Long id) {
        Post post = postRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Post not found"));
        post.setActive(false);
        postRepository.save(post);
    }

    public void incrementViews(Long id) {
        postRepository.findById(id).ifPresent(post -> {
            post.setViews(post.getViews() + 1);
            postRepository.save(post);
        });
    }

    public String uploadAttachment(MultipartFile file, Long postId) throws Exception {
        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new RuntimeException("Post not found"));

        Path uploadPath = Paths.get(UPLOAD_DIR);
        if (!Files.exists(uploadPath)) {
            Files.createDirectories(uploadPath);
        }

        String fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();
        Files.copy(file.getInputStream(), uploadPath.resolve(fileName));

        post.setAttachmentUrl("/uploads/" + fileName);
        post.setAttachmentName(file.getOriginalFilename());
        postRepository.save(post);

        return post.getAttachmentUrl();
    }

    public List<Post> getTrendingPosts() {
        return postRepository.findTop10ByActiveTrueOrderByViewsDesc();
    }

    public List<Post> getRecentPosts() {
        return postRepository.findTop10ByActiveTrueOrderByCreatedAtDesc();
    }
}