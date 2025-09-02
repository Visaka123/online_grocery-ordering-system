
package com.examly.springapp.config;

import com.examly.springapp.model.ERole;
import com.examly.springapp.model.User;
import com.examly.springapp.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Set;

@Configuration
public class DataSeeder {
    @Bean
    CommandLineRunner seed(UserRepository repo, PasswordEncoder enc){
        return args -> {
            if (repo.findByUsername("admin").isEmpty()) {
                User u = new User();
                u.setUsername("admin");
                u.setPassword(enc.encode("admin123"));
                u.setEmail("admin@example.com");
                u.setRoles(Set.of(ERole.ROLE_ADMIN, ERole.ROLE_VENDOR));
                repo.save(u);
            }
        };
    }
}
