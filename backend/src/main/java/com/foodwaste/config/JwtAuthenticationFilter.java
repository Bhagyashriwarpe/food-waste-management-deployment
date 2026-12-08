package com.foodwaste.config;

import com.foodwaste.entity.User;
import com.foodwaste.repository.UserRepository;
import com.foodwaste.service.JwtService;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.Collections;
import java.util.Optional;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private final JwtService jwtService;
    private final UserRepository userRepository;

    public JwtAuthenticationFilter(
            JwtService jwtService,
            UserRepository userRepository
    ) {
        this.jwtService = jwtService;
        this.userRepository = userRepository;
    }

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain
    ) throws ServletException, IOException {

        System.out.println("========== JWT FILTER ==========");
        System.out.println("Request: " + request.getMethod() + " " + request.getRequestURI());

        String authHeader = request.getHeader("Authorization");

        if (authHeader == null) {
            System.out.println("Authorization header: NULL");
            filterChain.doFilter(request, response);
            return;
        }

        System.out.println("Authorization header received");

        if (!authHeader.startsWith("Bearer ")) {
            System.out.println("Authorization header does NOT start with Bearer");
            filterChain.doFilter(request, response);
            return;
        }

        String token = authHeader.substring(7);

        try {

            String email = jwtService.extractEmail(token);

            System.out.println("Email extracted from JWT: " + email);

            if (email != null &&
                    SecurityContextHolder.getContext().getAuthentication() == null) {

                Optional<User> optionalUser =
                        userRepository.findByEmail(email);

                if (optionalUser.isEmpty()) {

                    System.out.println("USER NOT FOUND: " + email);

                } else {

                    User user = optionalUser.get();

                    System.out.println("USER FOUND: " + user.getEmail());
                    System.out.println("USER ROLE: " + user.getRole());

                    boolean valid = jwtService.isTokenValid(token, email);

                    System.out.println("JWT VALID: " + valid);

                    if (valid) {

                        SimpleGrantedAuthority authority =
                                new SimpleGrantedAuthority(
                                        "ROLE_" + user.getRole().name()
                                );

                        UsernamePasswordAuthenticationToken authentication =
                                new UsernamePasswordAuthenticationToken(
                                        user,
                                        null,
                                        Collections.singletonList(authority)
                                );

                        SecurityContextHolder
                                .getContext()
                                .setAuthentication(authentication);

                        System.out.println("AUTHENTICATION SET SUCCESSFULLY");
                        System.out.println(
                                "Authorities: " +
                                        SecurityContextHolder
                                                .getContext()
                                                .getAuthentication()
                                                .getAuthorities()
                        );
                    }
                }
            }

        } catch (Exception e) {

            System.out.println("JWT ERROR: " + e.getClass().getName());
            System.out.println("JWT ERROR MESSAGE: " + e.getMessage());
        }

        System.out.println("================================");

        filterChain.doFilter(request, response);
    }
}